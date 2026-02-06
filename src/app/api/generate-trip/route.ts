import { NextRequest, NextResponse } from "next/server";
import { generateTrip } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const { region, interests, vibe } = await req.json();

    if (!region || typeof region !== "string") {
      return NextResponse.json(
        { error: "Region is required" },
        { status: 400 }
      );
    }

    // TODO: Add auth check and usage limits when Supabase is configured
    // const supabase = getSupabaseServer();
    // const { data: { user } } = await supabase.auth.getUser(token);
    // Check free_trips_used < FREE_TRIP_LIMIT or user has paid plan

    const trip = await generateTrip(region, interests || "", vibe || "");

    // TODO: Save trip to Supabase when configured
    // await supabase.from('trips').insert({
    //   user_id: user.id,
    //   title: trip.title,
    //   region: trip.region,
    //   narrative: trip.narrative,
    //   places: trip.places,
    // });

    return NextResponse.json(trip);
  } catch (error) {
    console.error("Trip generation error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to generate trip",
      },
      { status: 500 }
    );
  }
}
