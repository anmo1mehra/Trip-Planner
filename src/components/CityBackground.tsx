"use client";

import { getCityVisual } from "@/data/cityVisuals";

type CityBackgroundProps = {
  city: string;
};

export default function CityBackground({ city }: CityBackgroundProps) {
  const visual = getCityVisual(city);
  const hasCity = Boolean(visual);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Soft tricolor base — always visible */}
      <div className="tricolor-base absolute inset-0" />

      {/* Subtle Ashoka Chakra watermark */}
      <div className="chakra-watermark absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />

      {/* City monument photo */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
          hasCity ? "opacity-100" : "opacity-0"
        }`}
      >
        {visual && (
          <div
            className="city-photo absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url("${visual.image}")` }}
          />
        )}
      </div>

      {/* Tricolor wash over city photo */}
      <div
        className={`tricolor-overlay absolute inset-0 transition-opacity duration-1000 ${
          hasCity ? "opacity-100" : "opacity-70"
        }`}
      />

      {/* Readability scrim */}
      <div
        className={`absolute inset-0 transition-all duration-1000 ${
          hasCity
            ? "bg-gradient-to-b from-white/55 via-white/72 to-white/88"
            : "bg-gradient-to-b from-white/30 via-white/50 to-white/75"
        }`}
      />

      {/* Decorative tricolor bands at edges */}
      <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-[#FF9933] via-white to-[#138808]" />
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#FF9933] via-white to-[#138808] opacity-80" />
    </div>
  );
}
