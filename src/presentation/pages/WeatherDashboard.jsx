import React, { useState } from 'react';
import { AlertTriangle, RefreshCw, X } from 'lucide-react';
import { useWeather } from '../../business/hooks/useWeather';
import { useCitySearch } from '../../business/hooks/useCitySearch';
import { useFavorites } from '../../business/hooks/useFavorites';
import BackgroundDecor from '../components/BackgroundDecor';
import Navbar from '../components/Navbar';
import CurrentWeather from '../components/CurrentWeather';
import WeatherDetails from '../components/WeatherDetails';
import HourlyForecast from '../components/HourlyForecast';
import DailyForecast from '../components/DailyForecast';
import FavoriteCities from '../components/FavoriteCities';
import LoadingState from '../components/LoadingState';

export default function WeatherDashboard() {
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);

  const {
    city,
    unit,
    weather,
    isLoading,
    isRefreshing,
    isLocating,
    error,
    geoError,
    setUnit,
    selectCity,
    locateMe,
    refreshWeather,
    clearGeoError,
  } = useWeather();

  const searchState = useCitySearch();
  const { favorites, isFavorite, toggleFavorite, removeFavorite } = useFavorites();

  const currentCityIsFav = isFavorite(city);

  return (
    <div className="min-h-screen relative flex flex-col">
      <BackgroundDecor />

      <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 flex-1 flex flex-col">
        <Navbar
          unit={unit}
          onUnitChange={setUnit}
          favoritesCount={favorites.length}
          isFavoritesOpen={isFavoritesOpen}
          onToggleFavorites={() => setIsFavoritesOpen((prev) => !prev)}
          searchState={searchState}
          onSelectCity={selectCity}
          onLocateMe={locateMe}
          isLocating={isLocating}
        />

        {/* Non-blocking Geolocation Status Notice */}
        {geoError && (
          <div
            role="status"
            className="mb-5 bg-white neo-card px-4 py-3 flex items-center justify-between gap-3 text-sm font-semibold text-ink"
          >
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0 text-ink" strokeWidth={2.5} />
              <span>{geoError}</span>
            </div>
            <button
              type="button"
              onClick={clearGeoError}
              aria-label="Dismiss location notice"
              className="p-1 rounded-md hover:bg-cream cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* Inline Error Banner when refreshing with cached weather */}
        {error && weather && !isLoading && (
          <div
            role="alert"
            className="mb-5 bg-coral/35 neo-card px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-sm font-bold text-ink"
          >
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="w-5 h-5 shrink-0" strokeWidth={2.5} />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={refreshWeather}
              className="neo-button bg-white px-3 py-1.5 text-xs font-display font-bold flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" strokeWidth={2.5} />
              Retry
            </button>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1">
          {isLoading ? (
            <LoadingState />
          ) : error && !weather ? (
            <section
              role="alert"
              className="max-w-lg mx-auto my-12 bg-white neo-card-lg p-7 text-center"
            >
              <div className="w-12 h-12 bg-coral border-[2.5px] border-ink rounded-xl shadow-neo-sm flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-6 h-6 text-ink" strokeWidth={2.5} />
              </div>
              <h2 className="font-display text-2xl font-bold text-ink mb-2">
                Could not load weather data
              </h2>
              <p className="text-sm font-medium text-ink/75 mb-6">{error}</p>
              <button
                type="button"
                onClick={refreshWeather}
                className="neo-button bg-sun px-5 py-2.5 font-display font-bold text-sm inline-flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" strokeWidth={2.5} />
                Try Again
              </button>
            </section>
          ) : weather ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-start">
              {/* Left Column: Hero Current Weather + Hourly Forecast */}
              <div className="lg:col-span-7 space-y-7 sm:space-y-8 min-w-0">
                <CurrentWeather
                  city={city}
                  current={weather.current}
                  unit={unit}
                  isFavorite={currentCityIsFav}
                  onToggleFavorite={() => toggleFavorite(city)}
                  onRefresh={refreshWeather}
                  isRefreshing={isRefreshing}
                />

                <HourlyForecast hourly={weather.hourly} unit={unit} />
              </div>

              {/* Right Column: Weather Details 2x2 + 7-Day Forecast */}
              <div className="lg:col-span-5 space-y-7 sm:space-y-8 min-w-0">
                <WeatherDetails current={weather.current} unit={unit} />
                <DailyForecast daily={weather.daily} unit={unit} />
              </div>
            </div>
          ) : null}
        </main>
      </div>

      {/* Favorite Cities Slide-Over Drawer */}
      <FavoriteCities
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favorites}
        activeCity={city}
        isCurrentCityFavorite={currentCityIsFav}
        onSelectCity={selectCity}
        onToggleFavorite={toggleFavorite}
        onRemoveFavorite={removeFavorite}
      />
    </div>
  );
}
