import React from 'react';
import { Droplet, Wind, Gauge, Sun } from 'lucide-react';
import { formatWindSpeed } from '../../business/utils/temperatureUtils';

export default function WeatherDetails({ current, unit }) {
  if (!current) return null;

  return (
    <section aria-label="Weather details">
      {/* Heading with playful Neo-Brutalist ink sparkle */}
      <div className="flex items-center gap-2 mb-3.5">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
          Weather Details
        </h2>
        <svg
          className="w-6 h-6 -mt-3 text-ink"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 16 L15 6"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M11 22 L20 20"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* 2x2 Checkerboard Grid matching reference (#A8D8EA & #FFFFFF) */}
      <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
        {/* Humidity */}
        <article className="bg-sky-soft neo-card p-4 flex items-center gap-3">
          <Droplet className="w-7 h-7 text-ink shrink-0" strokeWidth={2.4} aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-semibold text-ink/80">Humidity</p>
            <p className="font-display text-xl sm:text-2xl font-bold text-ink leading-tight tabular-nums">
              {current.humidity}%
            </p>
          </div>
        </article>

        {/* Wind Speed & Direction */}
        <article className="bg-white neo-card p-4 flex items-center gap-3">
          <Wind className="w-7 h-7 text-ink shrink-0" strokeWidth={2.4} aria-hidden="true" />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="text-xs sm:text-sm font-semibold text-ink/80">Wind</p>
              <span className="text-[11px] font-display font-bold px-1.5 py-0.2 rounded border border-ink bg-cream">
                {current.windDirectionCompass}
              </span>
            </div>
            <p className="font-display text-xl sm:text-2xl font-bold text-ink leading-tight tabular-nums truncate">
              {formatWindSpeed(current.windSpeedKmh, unit)}
            </p>
          </div>
        </article>

        {/* Atmospheric Pressure */}
        <article className="bg-white neo-card p-4 flex items-center gap-3">
          <Gauge className="w-7 h-7 text-ink shrink-0" strokeWidth={2.4} aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-semibold text-ink/80">Pressure</p>
            <p className="font-display text-lg sm:text-2xl font-bold text-ink leading-tight tabular-nums truncate">
              {current.pressureHpa} <span className="text-sm sm:text-base font-bold">hPa</span>
            </p>
          </div>
        </article>

        {/* UV Index */}
        <article className="bg-sky-soft neo-card p-4 flex items-center gap-3">
          <Sun className="w-7 h-7 text-ink shrink-0" strokeWidth={2.4} aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-semibold text-ink/80">UV Index</p>
            <div className="flex items-center flex-wrap gap-1.5 mt-0.5">
              <span className="font-display text-xl sm:text-2xl font-bold text-ink leading-tight tabular-nums">
                {current.uvIndex}
              </span>
              <span
                className={`text-[11px] sm:text-xs font-display font-bold px-2 py-0.5 rounded-md border-[2px] border-ink leading-none ${current.uvRisk.badgeClass}`}
              >
                {current.uvRisk.label}
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
