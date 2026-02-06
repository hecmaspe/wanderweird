"use client";

import { useState } from "react";
import type { Place } from "@/lib/types";
import { CATEGORY_ICONS } from "@/lib/types";

interface PlaceCardProps {
  place: Place;
  index: number;
  isActive: boolean;
  onToggle: () => void;
}

export function PlaceCard({ place, index, isActive, onToggle }: PlaceCardProps) {
  const icon = CATEGORY_ICONS[place.category] || "📍";

  return (
    <div>
      {/* Card Header (always visible) */}
      <div
        onClick={onToggle}
        className={`
          border cursor-pointer transition-all duration-250 p-5
          ${isActive
            ? "bg-parchment-700 border-parchment-700"
            : "bg-parchment-50 border-parchment-300 hover:translate-x-1"
          }
        `}
        style={{
          opacity: 0,
          animation: `fadeUp 0.4s ease ${index * 0.05}s forwards`,
        }}
      >
        <div className="flex items-start gap-3">
          <span
            className={`text-2xl leading-none flex-shrink-0 ${isActive ? "brightness-200" : "grayscale-[20%]"}`}
          >
            {icon}
          </span>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3
                className={`font-serif text-[17px] font-semibold leading-tight ${
                  isActive ? "text-parchment-100" : "text-parchment-700"
                }`}
              >
                {place.name}
              </h3>
              <span
                className={`text-[9px] font-mono px-1.5 py-0.5 tracking-wide ${
                  isActive
                    ? "bg-parchment-400 text-parchment-100"
                    : "bg-parchment-700 text-parchment-100"
                }`}
              >
                {"★".repeat(place.quirkFactor)}
              </span>
            </div>
            <p
              className={`font-mono text-[10px] tracking-wide mt-1 ${
                isActive ? "text-parchment-400" : "text-parchment-500"
              }`}
            >
              {place.location}
            </p>
            <p
              className={`font-serif text-sm mt-2 leading-relaxed italic ${
                isActive ? "text-parchment-300" : "text-parchment-600"
              }`}
            >
              &ldquo;{place.hook}&rdquo;
            </p>
          </div>
          <span
            className={`font-mono text-base flex-shrink-0 transition-transform duration-200 ${
              isActive
                ? "text-parchment-400 rotate-45"
                : "text-parchment-400"
            }`}
          >
            +
          </span>
        </div>
      </div>

      {/* Expanded Detail Panel */}
      {isActive && (
        <div className="bg-parchment-50 border-t-[3px] border-t-parchment-400 p-6 animate-fade-in">
          <p className="font-serif text-base text-parchment-600 leading-[1.75] mb-5">
            {place.description}
          </p>

          <div className="bg-parchment-200 p-4 border-l-[3px] border-l-parchment-700 mb-5">
            <p className="font-mono text-[9px] text-parchment-500 tracking-[1.5px] uppercase mb-1">
              Insider Tip
            </p>
            <p className="font-serif text-sm text-parchment-600 leading-relaxed">
              {place.tips}
            </p>
          </div>

          <div className="flex gap-2 flex-wrap">
            <a
              href={`https://www.google.com/maps/search/${encodeURIComponent(
                place.searchQuery || place.name
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-1.5 no-underline"
            >
              📍 Google Maps
            </a>
            <a
              href={`https://www.google.com/search?tbm=isch&q=${encodeURIComponent(
                `${place.name} ${place.location}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-1.5 no-underline"
            >
              🖼️ Photos
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
