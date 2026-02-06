import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import Stripe from "stripe";

// Disable body parsing — Stripe needs the raw body for signature verification
export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature")!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.userId;
      const plan = session.metadata?.plan;

      if (userId && plan) {
        // TODO: Update user profile in Supabase
        // const supabase = getSupabaseServer();
        // await supabase
        //   .from('profiles')
        //   .update({
        //     plan: plan,
        //     stripe_customer_id: session.customer as string
        //   })
        //   .eq('id', userId);

        console.log(`User ${userId} upgraded to ${plan}`);
      }
      break;
    }

    case "customer.subscription.deleted": {
      const subscription = event.data.object as Stripe.Subscription;
      const customerId = subscription.customer as string;

      // TODO: Downgrade user in Supabase
      // const supabase = getSupabaseServer();
      // await supabase
      //   .from('profiles')
      //   .update({ plan: 'free' })
      //   .eq('stripe_customer_id', customerId);

      console.log(`Customer ${customerId} subscription cancelled`);
      break;
    }
  }

  return NextResponse.json({ received: true });
}
