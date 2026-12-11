import React from 'react';
import { MapPin, Bookmark, RefreshCw, Sunrise, Sunset, Thermometer } from 'lucide-react';
import { formatTemperature } from '../../business/utils/temperatureUtils';
import { formatCityLabel } from '../../business/utils/weatherUtils';
import WeatherIcon from './WeatherIcon';

export default function CurrentWeather({
  city,
  current,
  unit,
  isFavorite,
  onToggleFavorite,
  onRefresh,
  isRefreshing,
}) {
  if (!current || !city) return null;

  const cityTitle = formatCityLabel(city);

  return (
    <section
      aria-label="Current weather"
      className="bg-sun neo-card-lg p-6 sm:p-8 relative overflow-hidden"
    >
      {/* Top Bar: Location & Quick Actions */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-ink shrink-0 fill-ink/15" strokeWidth={2.7} />
          <h1 className="font-display text-xl sm:text-2xl font-bold text-ink truncate">
            {cityTitle}
          </h1>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleFavorite}
            title={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
            aria-label={isFavorite ? `Remove ${city.name} from favorites` : `Save ${city.name} to favorites`}
            aria-pressed={isFavorite}
            className={`w-9 h-9 rounded-lg border-2 border-ink flex items-center justify-center transition-colors cursor-pointer shadow-[2px_2px_0px_#171717] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none ${
              isFavorite ? 'bg-ink text-sun' : 'bg-white/80 hover:bg-white text-ink'
            }`}
          >
            <Bookmark
              className={`w-4 h-4 ${isFavorite ? 'fill-sun' : ''}`}
              strokeWidth={2.5}
            />
          </button>

          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            title="Refresh weather data"
            aria-label="Refresh weather data"
            className="w-9 h-9 rounded-lg border-2 border-ink bg-white/80 hover:bg-white text-ink flex items-center justify-center transition-colors cursor-pointer shadow-[2px_2px_0px_#171717] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none disabled:opacity-60"
          >
            <RefreshCw
              className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`}
              strokeWidth={2.5}
            />
          </button>
        </div>
      </div>

      {/* Main Content: Temperature + Weather Illustration */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-display text-7xl sm:text-[5.25rem] xl:text-[5.75rem] font-bold tracking-tight leading-none text-ink tabular-nums">
            {formatTemperature(current.temperatureC, unit)}
          </p>
          <p className="font-display text-xl sm:text-2xl font-bold text-ink mt-2.5">
            {current.conditionLabel}
          </p>
          <div className="flex items-center gap-4 mt-1.5 text-sm sm:text-base font-bold text-ink">
            <span>H: {formatTemperature(current.highTempC, unit)}</span>
            <span>L: {formatTemperature(current.lowTempC, unit)}</span>
          </div>
        </div>

        <div className="self-center sm:self-auto shrink-0">
          <WeatherIcon icon={current.icon} size="hero" />
        </div>
      </div>

      {/* Bottom Meta Strip: Feels Like, Sunrise, Sunset */}
      <div className="mt-5 pt-4 border-t-2 border-ink/20 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-bold text-ink">
        <div className="flex items-center gap-1.5">
          <Thermometer className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
          <span>Feels like {formatTemperature(current.apparentTemperatureC, unit)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Sunrise className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
          <span>Sunrise {current.sunrise}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Sunset className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
          <span>Sunset {current.sunset}</span>
        </div>
      </div>
    </section>
  );
}
