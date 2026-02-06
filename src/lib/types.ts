export interface Place {
  name: string;
  location: string;
  category:
    | "church"
    | "village"
    | "castle"
    | "ruin"
    | "nature"
    | "museum"
    | "food"
    | "viewpoint"
    | "monument";
  hook: string;
  description: string;
  tips: string;
  quirkFactor: number;
  searchQuery: string;
}

export interface Trip {
  id?: string;
  title: string;
  region: string;
  narrative: string;
  places: Place[];
  createdAt?: string;
  userId?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  freeTripsUsed: number;
  plan: "free" | "single" | "monthly";
  stripeCustomerId?: string;
}

export const CATEGORY_ICONS: Record<string, string> = {
  church: "⛪",
  village: "🏘️",
  castle: "🏰",
  ruin: "🏛️",
  nature: "🌿",
  museum: "🎭",
  food: "🍷",
  viewpoint: "👁️",
  monument: "🗿",
};

export const FREE_TRIP_LIMIT = parseInt(
  process.env.NEXT_PUBLIC_FREE_TRIPS || "2",
  10
);
