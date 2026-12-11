import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Droplets } from 'lucide-react';
import { formatTemperature } from '../../business/utils/temperatureUtils';
import WeatherIcon from './WeatherIcon';

export default function HourlyForecast({ hourly, unit }) {
  const scrollRef = useRef(null);

  if (!Array.isArray(hourly) || hourly.length === 0) return null;

  const scrollTrack = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction * 280,
      behavior: 'smooth',
    });
  };

  return (
    <section aria-label="Hourly forecast">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-3 mb-3.5">
        <div className="flex items-center gap-2.5">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
            Hourly Forecast
          </h2>
          {/* Hand-drawn Neo-Brutalist ink dash accent matching reference */}
          <svg
            className="w-10 h-4 text-ink hidden sm:block"
            viewBox="0 0 46 14"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 10 Q18 2 43 7"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs sm:text-sm font-semibold text-ink/75">
            Next 24 Hours
          </span>
          <div className="hidden sm:flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll hourly forecast left"
              className="w-7 h-7 rounded-md border-2 border-ink bg-white hover:bg-sun flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-ink" strokeWidth={2.5} />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll hourly forecast right"
              className="w-7 h-7 rounded-md border-2 border-ink bg-white hover:bg-sun flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-ink" strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scrollable Cards */}
      <div
        ref={scrollRef}
        className="flex gap-2.5 sm:gap-3 overflow-x-auto pb-3 pt-0.5 neo-scroll snap-x"
      >
        {hourly.map((slot) => (
          <article
            key={slot.time}
            title={`${slot.label}: ${slot.conditionLabel}, ${slot.precipitationProbability}% rain chance`}
            className={`snap-start shrink-0 w-[78px] sm:w-[82px] neo-card px-2 py-3.5 flex flex-col items-center justify-between gap-2.5 transition-transform duration-150 hover:-translate-y-0.5 ${
              slot.isNow ? 'bg-sun' : 'bg-white'
            }`}
          >
            <span className="font-display text-xs sm:text-sm font-bold text-ink whitespace-nowrap">
              {slot.label}
            </span>

            <WeatherIcon icon={slot.icon} size="compact" />

            <div className="flex flex-col items-center gap-1">
              <span className="font-display text-sm sm:text-base font-bold text-ink tabular-nums">
                {formatTemperature(slot.temperatureC, unit)}
              </span>
              <span
                className="inline-flex items-center gap-0.5 text-[11px] font-bold text-ink/70 tabular-nums"
                aria-label={`${slot.precipitationProbability}% precipitation probability`}
              >
                <Droplets className="w-3 h-3 text-ink/70" strokeWidth={2.4} aria-hidden="true" />
                {slot.precipitationProbability}%
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
