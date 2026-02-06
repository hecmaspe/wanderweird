"use client";

import { useState } from "react";

interface PricingProps {
  onClose: () => void;
}

export function Pricing({ onClose }: PricingProps) {
  const [loading, setLoading] = useState<string | null>(null);

  const handlePurchase = async (plan: "single" | "monthly") => {
    setLoading(plan);

    try {
      // TODO: When Stripe is configured, create a checkout session
      // const res = await fetch("/api/create-checkout", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ plan }),
      // });
      // const { url } = await res.json();
      // window.location.href = url;

      alert(
        `Stripe integration ready! Configure your .env.local with Stripe keys to enable payments.\n\nPlan selected: ${plan}`
      );
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-parchment-100 max-w-lg w-full p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-parchment-500 text-xl cursor-pointer hover:text-parchment-700"
        >
          ✕
        </button>

        <div className="text-center mb-8">
          <p className="label">Unlock More Adventures</p>
          <h2 className="font-serif text-2xl font-semibold mt-2 mb-3">
            You&apos;ve used your free trips
          </h2>
          <p className="font-serif text-sm text-parchment-500 italic">
            Keep discovering the world&apos;s hidden gems
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {/* Single Trip */}
          <div
            className="border border-parchment-300 p-5 cursor-pointer transition-colors hover:border-parchment-400"
            onClick={() => handlePurchase("single")}
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-serif text-lg font-semibold">
                  Single Trip
                </h3>
                <p className="font-mono text-[10px] text-parchment-500 tracking-wider">
                  ONE-TIME PURCHASE
                </p>
              </div>
              <span className="font-serif text-2xl font-bold text-parchment-400">
                $3.99
              </span>
            </div>
            <p className="font-serif text-sm text-parchment-600">
              One AI-researched itinerary with 10-12 hidden gems,
              insider tips, and Google Maps links.
            </p>
          </div>

          {/* Monthly */}
          <div
            className="border-2 border-parchment-700 p-5 cursor-pointer relative transition-colors hover:bg-parchment-50"
            onClick={() => handlePurchase("monthly")}
          >
            <span className="absolute -top-3 left-4 bg-parchment-700 text-parchment-100 font-mono text-[9px] tracking-wider px-3 py-1">
              BEST VALUE
            </span>
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-serif text-lg font-semibold">
                  Monthly Unlimited
                </h3>
                <p className="font-mono text-[10px] text-parchment-500 tracking-wider">
                  CANCEL ANYTIME
                </p>
              </div>
              <div className="text-right">
                <span className="font-serif text-2xl font-bold text-parchment-400">
                  $9.99
                </span>
                <p className="font-mono text-[9px] text-parchment-500">
                  /month
                </p>
              </div>
            </div>
            <p className="font-serif text-sm text-parchment-600">
              Unlimited trips, saved itineraries, and early access to
              new features like offline maps and trip sharing.
            </p>
          </div>
        </div>

        <p className="font-mono text-[9px] text-parchment-300 text-center mt-6 tracking-wide">
          SECURE PAYMENT VIA STRIPE · INSTANT ACCESS · NO ADS
        </p>
      </div>
    </div>
  );
}
