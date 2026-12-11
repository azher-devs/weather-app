import React, { useState, useRef, useEffect } from 'react';
import { Search, LocateFixed, X, Loader2, MapPin, AlertCircle } from 'lucide-react';

export default function SearchBar({
  query,
  onQueryChange,
  results,
  isSearching,
  searchError,
  hasSearched,
  onRunSearch,
  onClearSearch,
  onSelectCity,
  onLocateMe,
  isLocating,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    setActiveIndex(-1);
  }, [results]);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleChooseCity = (city) => {
    onSelectCity(city);
    onClearSearch();
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (activeIndex >= 0 && results[activeIndex]) {
      handleChooseCity(results[activeIndex]);
      return;
    }
    if (results.length > 0) {
      handleChooseCity(results[0]);
      return;
    }
    const trimmed = query.trim();
    if (trimmed.length >= 2) {
      setIsOpen(true);
      const found = await onRunSearch(trimmed);
      if (found.length === 1) {
        handleChooseCity(found[0]);
      }
    }
  };

  const handleKeyDown = (event) => {
    if (!isOpen && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      setIsOpen(true);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
    } else if (event.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  const showDropdown =
    isOpen && query.trim().length >= 2 && (isSearching || hasSearched || Boolean(searchError));

  return (
    <div ref={containerRef} className="relative w-full">
      <form onSubmit={handleSubmit} role="search" aria-label="Search for a city">
        <div className="flex items-center bg-white border-[2.5px] border-ink rounded-xl shadow-neo px-3.5 py-2 focus-within:ring-2 focus-within:ring-sun transition-shadow">
          <Search className="w-5 h-5 text-ink shrink-0" strokeWidth={2.5} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              onQueryChange(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search for a city..."
            aria-label="Search for a city"
            aria-expanded={showDropdown}
            aria-autocomplete="list"
            autoComplete="off"
            className="w-full bg-transparent px-3 text-base font-medium text-ink placeholder:text-ink/50 focus:outline-none"
          />

          {isSearching && (
            <Loader2
              className="w-4 h-4 text-ink animate-spin shrink-0 mr-1.5"
              strokeWidth={2.5}
              aria-label="Searching"
            />
          )}

          {query && !isSearching && (
            <button
              type="button"
              onClick={() => {
                onClearSearch();
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="p-1 rounded-md hover:bg-cream text-ink/70 hover:text-ink transition-colors cursor-pointer mr-1"
            >
              <X className="w-4 h-4" strokeWidth={2.5} />
            </button>
          )}

          <button
            type="button"
            onClick={onLocateMe}
            disabled={isLocating}
            title="Use my current location"
            aria-label="Use my current location"
            className="p-1.5 rounded-lg border-2 border-transparent hover:border-ink hover:bg-sun text-ink transition-colors cursor-pointer disabled:opacity-50 shrink-0"
          >
            {isLocating ? (
              <Loader2 className="w-4 h-4 animate-spin" strokeWidth={2.5} />
            ) : (
              <LocateFixed className="w-4 h-4" strokeWidth={2.5} />
            )}
          </button>
        </div>
      </form>

      {showDropdown && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+10px)] z-40 bg-white border-[2.5px] border-ink rounded-xl shadow-neo-md overflow-hidden"
        >
          {isSearching && results.length === 0 && (
            <div className="flex items-center gap-2.5 px-4 py-3.5 text-sm font-medium text-ink/75">
              <Loader2 className="w-4 h-4 animate-spin" strokeWidth={2.5} />
              <span>Searching cities...</span>
            </div>
          )}

          {searchError && (
            <div className="flex items-center gap-2.5 px-4 py-3.5 text-sm font-semibold text-ink bg-coral/25">
              <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={2.5} />
              <span>{searchError}</span>
            </div>
          )}

          {!isSearching && !searchError && hasSearched && results.length === 0 && (
            <div className="px-4 py-4 text-sm font-medium text-ink/75">
              No cities found for <span className="font-bold text-ink">"{query.trim()}"</span>. Try a different city name.
            </div>
          )}

          {results.length > 0 && (
            <ul className="divide-y-2 divide-ink/10 max-h-72 overflow-y-auto">
              {results.map((city, idx) => {
                const isActive = idx === activeIndex;
                const regionText = [city.admin1, city.country].filter(Boolean).join(', ');
                return (
                  <li key={city.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleChooseCity(city)}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-left transition-colors cursor-pointer ${
                        isActive ? 'bg-sun' : 'bg-white hover:bg-sun/60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <MapPin className="w-4 h-4 text-ink shrink-0" strokeWidth={2.5} />
                        <div className="min-w-0">
                          <p className="font-display font-bold text-ink truncate">{city.name}</p>
                          {regionText && (
                            <p className="text-xs font-medium text-ink/70 truncate">{regionText}</p>
                          )}
                        </div>
                      </div>
                      {city.countryCode && (
                        <span className="text-xs font-display font-bold px-2 py-0.5 rounded border-2 border-ink bg-cream shrink-0">
                          {city.countryCode}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
