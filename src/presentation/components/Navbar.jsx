import React from 'react';
import { Cloud, Bookmark } from 'lucide-react';
import SearchBar from './SearchBar';

export default function Navbar({
  unit,
  onUnitChange,
  favoritesCount,
  isFavoritesOpen,
  onToggleFavorites,
  searchState,
  onSelectCity,
  onLocateMe,
  isLocating,
}) {
  return (
    <header className="w-full mb-7 sm:mb-9">
      <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-10 h-10 bg-sun border-[2.5px] border-ink rounded-lg shadow-neo-sm flex items-center justify-center">
            <Cloud className="w-6 h-6 text-ink fill-white" strokeWidth={2.5} aria-hidden="true" />
          </div>
          <span className="font-display text-2xl sm:text-[1.65rem] font-bold tracking-tight text-ink">
            Weather.
          </span>
        </div>

        {/* Right Controls (order-2 on mobile so SearchBar sits cleanly below on mobile) */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 md:order-3">
          {/* °C / °F Segmented Toggle */}
          <div
            role="group"
            aria-label="Temperature unit"
            className="inline-flex border-[2.5px] border-ink rounded-lg shadow-neo-sm overflow-hidden bg-white"
          >
            <button
              type="button"
              onClick={() => onUnitChange('C')}
              aria-pressed={unit === 'C'}
              className={`px-3.5 py-2 text-sm font-display font-bold transition-colors cursor-pointer ${
                unit === 'C' ? 'bg-sun text-ink' : 'bg-white text-ink hover:bg-cream'
              }`}
            >
              °C
            </button>
            <div className="w-[2px] bg-ink" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onUnitChange('F')}
              aria-pressed={unit === 'F'}
              className={`px-3.5 py-2 text-sm font-display font-bold transition-colors cursor-pointer ${
                unit === 'F' ? 'bg-sun text-ink' : 'bg-white text-ink hover:bg-cream'
              }`}
            >
              °F
            </button>
          </div>

          {/* Favorites Drawer Button */}
          <button
            type="button"
            onClick={onToggleFavorites}
            aria-label="Open favorite cities"
            aria-expanded={isFavoritesOpen}
            className={`relative w-11 h-10 neo-button flex items-center justify-center ${
              isFavoritesOpen ? 'bg-sun' : 'bg-white hover:bg-cream'
            }`}
          >
            <Bookmark
              className={`w-5 h-5 text-ink ${favoritesCount > 0 ? 'fill-sun' : ''}`}
              strokeWidth={2.5}
            />
            {favoritesCount > 0 && (
              <span className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1 rounded-full bg-ink text-cream text-[11px] font-display font-bold flex items-center justify-center border-2 border-cream">
                {favoritesCount}
              </span>
            )}
          </button>
        </div>

        {/* Center Search Input */}
        <div className="w-full md:flex-1 md:max-w-xl md:mx-4 md:order-2">
          <SearchBar
            query={searchState.query}
            onQueryChange={searchState.setQuery}
            results={searchState.results}
            isSearching={searchState.isSearching}
            searchError={searchState.searchError}
            hasSearched={searchState.hasSearched}
            onRunSearch={searchState.runSearch}
            onClearSearch={searchState.clearSearch}
            onSelectCity={onSelectCity}
            onLocateMe={onLocateMe}
            isLocating={isLocating}
          />
        </div>
      </div>
    </header>
  );
}
