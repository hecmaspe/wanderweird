"use client";

import { useState, useRef } from "react";
import type { Trip } from "@/lib/types";
import { PlaceCard } from "./PlaceCard";

interface TripViewProps {
  trip: Trip;
}

export function TripView({ trip }: TripViewProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const toggle = (index: number) => {
    setSelectedIndex(index === selectedIndex ? null : index);
    if (index !== selectedIndex) {
      setTimeout(() => {
        detailRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }, 80);
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Trip Header */}
      <div className="text-center mb-8">
        <h2 className="font-serif text-2xl font-semibold mb-2">
          {trip.title}
        </h2>
        <p className="font-mono text-[10px] text-parchment-400 tracking-[2px] mb-3">
          {trip.places.length} HIDDEN GEMS · {trip.region.toUpperCase()}
        </p>
        <p className="font-serif text-base italic text-parchment-600 max-w-xl mx-auto leading-relaxed">
          {trip.narrative}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="flex gap-0.5 mb-6">
        {trip.places.map((_, i) => (
          <div
            key={i}
            onClick={() => toggle(i)}
            className={`flex-1 h-[5px] cursor-pointer transition-colors duration-200 rounded-sm ${
              i === selectedIndex ? "bg-parchment-400" : "bg-parchment-300"
            }`}
            title={trip.places[i].name}
          />
        ))}
      </div>

      {/* Place Cards */}
      <div className="flex flex-col gap-1.5">
        {trip.places.map((place, i) => (
          <div key={i} ref={i === selectedIndex ? detailRef : undefined}>
            <PlaceCard
              place={place}
              index={i}
              isActive={i === selectedIndex}
              onToggle={() => toggle(i)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
