import React from 'react';
import { Calendar, Droplets } from 'lucide-react';
import { formatTemperature } from '../../business/utils/temperatureUtils';
import WeatherIcon from './WeatherIcon';

export default function DailyForecast({ daily, unit }) {
  if (!Array.isArray(daily) || daily.length === 0) return null;

  return (
    <section
      aria-label="7-Day forecast"
      className="bg-cream-card neo-card-lg p-5 sm:p-6"
    >
      {/* Card Header */}
      <div className="flex items-center justify-center sm:justify-start gap-2.5 mb-4">
        <Calendar className="w-5 h-5 text-ink" strokeWidth={2.6} aria-hidden="true" />
        <h2 className="font-display text-xl font-bold text-ink">
          7-Day Forecast
        </h2>
      </div>

      {/* 7-Day Rows */}
      <ul className="divide-y divide-ink/15">
        {daily.map((day) => (
          <li
            key={day.date}
            className={day.isToday ? 'pb-1.5 border-b-0' : 'py-1.5 first:pt-0 last:pb-0'}
          >
            <div
              className={`grid grid-cols-[54px_1fr_54px_auto] items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                day.isToday ? 'bg-sun' : 'hover:bg-white/70'
              }`}
            >
              {/* Day Name */}
              <span className="font-display text-base font-bold text-ink">
                {day.dayName}
              </span>

              {/* Condition Icon */}
              <div
                className="flex items-center justify-center"
                title={day.conditionLabel}
              >
                <WeatherIcon icon={day.icon} size="compact" className="w-8 h-8" />
              </div>

              {/* Precipitation Probability */}
              <span
                className="inline-flex items-center justify-center gap-0.5 text-xs font-bold text-ink/70 tabular-nums"
                title={`Precipitation probability: ${day.precipitationProbability}%`}
              >
                <Droplets className="w-3.5 h-3.5" strokeWidth={2.3} aria-hidden="true" />
                {day.precipitationProbability}%
              </span>

              {/* Max / Min Temperatures */}
              <div className="text-right font-display text-sm sm:text-base tabular-nums whitespace-nowrap">
                <span className="font-bold text-ink">
                  {formatTemperature(day.maxTempC, unit)}
                </span>
                <span className="text-ink/50 font-semibold mx-1">/</span>
                <span className="font-semibold text-ink/80">
                  {formatTemperature(day.minTempC, unit)}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
