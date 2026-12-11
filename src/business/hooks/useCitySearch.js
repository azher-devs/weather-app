import { useState, useEffect, useCallback, useRef } from 'react';
import { searchCities } from '../../data/services/geocodingService';

/**
 * Custom hook managing debounced city search queries via Open-Meteo Geocoding API.
 */
export function useCitySearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const abortControllerRef = useRef(null);

  const runSearch = useCallback(async (searchTerm) => {
    const trimmed = searchTerm.trim();

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    if (trimmed.length < 2) {
      setResults([]);
      setSearchError(null);
      setHasSearched(false);
      setIsSearching(false);
      return [];
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsSearching(true);
    setSearchError(null);

    try {
      const cities = await searchCities(trimmed, controller.signal);
      setResults(cities);
      setHasSearched(true);
      setIsSearching(false);
      return cities;
    } catch (error) {
      if (error.name === 'AbortError') {
        return [];
      }
      setResults([]);
      setHasSearched(true);
      setSearchError(error.message || 'Could not search for cities.');
      setIsSearching(false);
      return [];
    }
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setSearchError(null);
      setHasSearched(false);
      setIsSearching(false);
      return undefined;
    }

    const timer = window.setTimeout(() => {
      runSearch(trimmed);
    }, 300);

    return () => {
      window.clearTimeout(timer);
    };
  }, [query, runSearch]);

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const clearSearch = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setQuery('');
    setResults([]);
    setSearchError(null);
    setHasSearched(false);
    setIsSearching(false);
  }, []);

  return {
    query,
    setQuery,
    results,
    isSearching,
    searchError,
    hasSearched,
    runSearch,
    clearSearch,
  };
}
