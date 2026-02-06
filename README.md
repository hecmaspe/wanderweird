# WanderWeird — Hidden Gems Road Trip Planner

AI-powered road trip itineraries that find the quirky, forgotten, and wonderful places guidebooks overlook.

![WanderWeird](https://img.shields.io/badge/Next.js-14-black) ![Claude](https://img.shields.io/badge/Claude_AI-Sonnet_4-orange) ![Stripe](https://img.shields.io/badge/Stripe-Payments-blue)

## What It Does

Users describe a region and their interests → Claude AI researches and generates a custom itinerary of 10-12 hidden gems → each place includes a hook, description, insider tips, quirk rating, Google Maps link, and photo search.

## Tech Stack

| Layer | Technology | Cost |
|-------|-----------|------|
| Frontend | Next.js 14 + Tailwind CSS | Free (Vercel) |
| AI | Claude API (Sonnet) | ~$0.01-0.05/trip |
| Database | Supabase (auth + storage) | Free tier |
| Payments | Stripe | 2.9% + $0.30/txn |
| Hosting | Vercel | Free (hobby) |

**Estimated monthly cost at launch: $0-20/month**

## Quick Start (5 minutes)

### 1. Clone and install

```bash
git clone <your-repo>
cd wanderweird
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

**Minimum to run (just AI generation):**
```
ANTHROPIC_API_KEY=sk-ant-xxxxx    # Get from console.anthropic.com
```

That's it! The app works with just the Anthropic key. Supabase and Stripe are optional — add them when you're ready to launch.

### 3. Run locally

```bash
npm run dev
```

Visit `http://localhost:3000`

### 4. Deploy to Vercel (free)

```bash
npx vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deployments.

Add your environment variables in Vercel Dashboard → Settings → Environment Variables.

## Adding Payments (Stripe)

### 1. Create Stripe Products

Go to [Stripe Dashboard](https://dashboard.stripe.com/products) and create:

- **Single Trip** — One-time, $3.99
- **Monthly Unlimited** — Recurring, $9.99/month

Copy the Price IDs to your `.env.local`.

### 2. Set up Webhook

In Stripe Dashboard → Developers → Webhooks:
- Endpoint: `https://your-domain.com/api/webhook`
- Events: `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.deleted`

### 3. Create Checkout API Route

Create `src/app/api/create-checkout/route.ts`:

```typescript
import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

export async function POST(req: NextRequest) {
  const { plan, userId } = await req.json();

  const priceId = plan === "monthly"
    ? process.env.STRIPE_PRICE_MONTHLY
    : process.env.STRIPE_PRICE_SINGLE_TRIP;

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    mode: plan === "monthly" ? "subscription" : "payment",
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}?success=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}?canceled=true`,
    metadata: { userId, plan },
  });

  return NextResponse.json({ url: session.url });
}
```

## Adding Auth & Database (Supabase)

### 1. Create Supabase Project

Go to [supabase.com](https://supabase.com) → New Project.

### 2. Run the SQL

Copy the SQL from `src/lib/supabase.ts` (in the comments) and run it in Supabase SQL Editor.

### 3. Enable Auth

In Supabase Dashboard → Authentication → Providers, enable:
- Email/Password
- Google OAuth (recommended)

### 4. Add Auth to the App

```typescript
// In your login component
import { getSupabaseBrowser } from "@/lib/supabase";

const supabase = getSupabaseBrowser();

// Sign up
await supabase.auth.signUp({ email, password });

// Sign in
await supabase.auth.signInWithPassword({ email, password });

// Google OAuth
await supabase.auth.signInWithOAuth({ provider: "google" });
```

## Monetization Strategy

### Pricing Model (recommended)
- **Free tier**: 2 trips (enough to hook users)
- **Single trip**: $3.99 (impulse buy before a real trip)
- **Monthly**: $9.99 (for travel enthusiasts / digital nomads)

### Revenue Projections

| Monthly Users | Conversion | Revenue |
|:---:|:---:|:---:|
| 1,000 | 5% single | ~$200 |
| 5,000 | 5% single, 2% monthly | ~$2,000 |
| 20,000 | 5% single, 3% monthly | ~$10,000 |

### Additional Revenue Streams

1. **Affiliate links** — Booking.com, GetYourGuide, Airbnb for accommodations near each place (~5-8% commission)
2. **Curated collections** — Pre-made trip packs ("All of Northern Spain's Hidden Churches") for $10-15
3. **Offline PDF export** — Premium feature, downloadable trip guides
4. **Sponsored placements** — Local hotels/restaurants pay to be featured in "Insider Tips" (mark as sponsored)
5. **API access** — Let travel bloggers embed your itineraries

## Project Structure

```
wanderweird/
├── src/
│   ├── app/
│   │   ├── globals.css          # Tailwind + custom styles
│   │   ├── layout.tsx           # Root layout + metadata
│   │   ├── page.tsx             # Main page (homepage)
│   │   └── api/
│   │       ├── generate-trip/
│   │       │   └── route.ts     # AI trip generation endpoint
│   │       └── webhook/
│   │           └── route.ts     # Stripe webhook handler
│   ├── components/
│   │   ├── PlaceCard.tsx        # Individual place display
│   │   ├── TripView.tsx         # Full trip itinerary
│   │   ├── TripGenerator.tsx    # Search form
│   │   └── Pricing.tsx          # Payment modal
│   └── lib/
│       ├── types.ts             # Shared TypeScript types
│       ├── ai.ts                # Claude API integration
│       ├── supabase.ts          # Database client + SQL schema
│       └── stripe.ts            # Payment processing
├── .env.example                 # Environment variables template
├── tailwind.config.js           # Theme customization
├── package.json
└── README.md
```

## Roadmap Ideas

- [ ] User accounts + saved trips
- [ ] Google Maps embed (visual map with pins)
- [ ] Trip sharing (public URLs)
- [ ] Offline PDF export
- [ ] Mobile app (React Native or PWA)
- [ ] Community ratings/reviews per place
- [ ] "Add your own gem" user submissions
- [ ] Multi-day trip planner with routing
- [ ] Integration with Google Places API for photos/hours/ratings

## License

MIT — build whatever you want with this.
