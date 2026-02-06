import Stripe from "stripe";
import { loadStripe } from "@stripe/stripe-js";

// Server-side Stripe instance
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20" as any,
});

// Client-side Stripe (lazy loaded)
let stripePromise: ReturnType<typeof loadStripe>;
export function getStripe() {
  if (!stripePromise) {
    stripePromise = loadStripe(
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
    );
  }
  return stripePromise;
}

/*
  ============================================
  STRIPE SETUP INSTRUCTIONS
  ============================================

  1. Create a Stripe account at https://dashboard.stripe.com

  2. Create two Products in the Stripe Dashboard:

     Product 1: "Single Trip"
       - One-time payment
       - Price: $3.99 (or your preferred price)
       - Copy the Price ID → STRIPE_PRICE_SINGLE_TRIP

     Product 2: "Monthly Unlimited"
       - Recurring monthly
       - Price: $9.99/month (or your preferred price)
       - Copy the Price ID → STRIPE_PRICE_MONTHLY

  3. Set up a Webhook:
     - Go to Developers → Webhooks
     - Add endpoint: https://your-domain.com/api/webhook
     - Events to listen for:
       - checkout.session.completed
       - customer.subscription.created
       - customer.subscription.deleted
     - Copy the Signing Secret → STRIPE_WEBHOOK_SECRET

  4. Copy your API keys from Developers → API Keys:
     - Publishable key → NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
     - Secret key → STRIPE_SECRET_KEY
*/
