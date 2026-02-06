"use client";

import { useState } from "react";
import type { Trip } from "@/lib/types";

const PRESETS = [
  {
    label: "Aragón's Hidden Churches",
    region: "Aragón, Spain",
    interests:
      "tiny villages with ancient churches, Romanesque architecture, hilltop hermitages",
    vibe: "off-the-beaten-path, mysterious, medieval",
  },
  {
    label: "Tuscany's Forgotten Hamlets",
    region: "Tuscany, Italy",
    interests:
      "abandoned hilltop villages, thermal springs, Etruscan ruins",
    vibe: "romantic, timeless, rustic",
  },
  {
    label: "Scottish Highlands Oddities",
    region: "Scottish Highlands, UK",
    interests:
      "standing stones, tiny fishing villages, haunted castles, quirky museums",
    vibe: "wild, mythical, windswept",
  },
  {
    label: "Provence Secret Spots",
    region: "Provence, France",
    interests:
      "perched villages, lavender fields, ancient abbeys, local markets",
    vibe: "sun-drenched, artisan, bohemian",
  },
];

const LOADING_MESSAGES = [
  "Scanning satellite imagery for hidden paths...",
  "Cross-referencing local folklore databases...",
  "Consulting ancient cartographic records...",
  "Decoding whispered traveler secrets...",
  "Triangulating coordinates of forgotten places...",
  "Dusting off medieval pilgrimage routes...",
  "Calibrating the serendipity engine...",
];

interface TripGeneratorProps {
  onTripGenerated: (trip: Trip) => void;
}

export function TripGenerator({ onTripGenerated }: TripGeneratorProps) {
  const [region, setRegion] = useState("");
  const [interests, setInterests] = useState("");
  const [vibe, setVibe] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<number | null>(null);
  const [loadingMsg, setLoadingMsg] = useState(0);

  const handlePreset = (preset: (typeof PRESETS)[0], idx: number) => {
    setRegion(preset.region);
    setInterests(preset.interests);
    setVibe(preset.vibe);
    setActivePreset(idx);
  };

  const handleGenerate = async () => {
    if (!region.trim() || loading) return;
    setLoading(true);
    setError(null);

    // Rotate loading messages
    const interval = setInterval(() => {
      setLoadingMsg((m) => (m + 1) % LOADING_MESSAGES.length);
    }, 3000);

    try {
      const res = await fetch("/api/generate-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ region, interests, vibe }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || `Server error ${res.status}`);
      }

      const trip: Trip = await res.json();
      onTripGenerated(trip);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
      clearInterval(interval);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Presets */}
      <div className="mb-8">
        <p className="label">Quick Adventures</p>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p, i) => (
            <button
              key={i}
              onClick={() => handlePreset(p, i)}
              className={`font-mono text-xs px-4 py-2 border transition-colors duration-200 cursor-pointer ${
                activePreset === i
                  ? "bg-parchment-700 text-parchment-100 border-parchment-700"
                  : "bg-transparent text-parchment-600 border-parchment-300 hover:border-parchment-400"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Form */}
      <div className="flex flex-col gap-6">
        <div>
          <label className="label">Region / Route</label>
          <input
            value={region}
            onChange={(e) => {
              setRegion(e.target.value);
              setActivePreset(null);
            }}
            placeholder="e.g. Aragón, Spain · The Dordogne · Rural Transylvania"
            className="input-field"
          />
        </div>
        <div>
          <label className="label">What fascinates you?</label>
          <textarea
            value={interests}
            onChange={(e) => {
              setInterests(e.target.value);
              setActivePreset(null);
            }}
            placeholder="e.g. tiny villages with churches, Romanesque architecture, hidden hot springs, abandoned places..."
            rows={2}
            className="input-field resize-y min-h-[60px] leading-relaxed"
          />
        </div>
        <div>
          <label className="label">Desired vibe</label>
          <input
            value={vibe}
            onChange={(e) => {
              setVibe(e.target.value);
              setActivePreset(null);
            }}
            placeholder="e.g. mysterious, off-the-beaten-path, peaceful, wild, romantic..."
            className="input-field"
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={!region.trim() || loading}
          className="btn-primary self-center mt-2"
        >
          {loading ? "Exploring..." : "Discover Hidden Gems"}
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex flex-col items-center py-16 gap-8 animate-fade-in">
          <div className="w-16 h-16 border-[3px] border-parchment-700 border-t-parchment-400 rounded-full animate-spin-slow" />
          <p className="font-serif text-lg text-parchment-500 italic text-center max-w-sm leading-relaxed">
            {LOADING_MESSAGES[loadingMsg]}
          </p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="mt-8 p-5 bg-parchment-200 border border-parchment-300 text-center animate-fade-in">
          <p className="font-mono text-sm text-parchment-600">{error}</p>
          <p className="font-serif text-sm text-parchment-500 mt-2 italic">
            Try a more specific region or check your connection.
          </p>
        </div>
      )}
    </div>
  );
}
