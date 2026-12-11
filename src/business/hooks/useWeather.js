import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchWeatherByCoordinates } from '../../data/services/weatherService';
import {
  loadTemperatureUnit,
  saveTemperatureUnit,
  loadLastCity,
  saveLastCity,
} from '../../data/storage/favoritesStorage';
import { DEFAULT_CITY, transformWeatherData } from '../utils/weatherUtils';
import { useGeolocation } from './useGeolocation';

/**
 * Primary application hook coordinating active city, weather fetching,
 * geolocation bootstrap, refresh, and temperature unit state.
 */
export function useWeather() {
  const [city, setCity] = useState(() => loadLastCity() || DEFAULT_CITY);
  const [unit, setUnitState] = useState(() => loadTemperatureUnit());
  const [weather, setWeather] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const { isLocating, geoError, detectLocation, clearGeoError } = useGeolocation();

  const abortRef = useRef(null);
  const userSelectedManuallyRef = useRef(Boolean(loadLastCity()));
  const didBootstrapGeoRef = useRef(false);

  const setUnit = useCallback((nextUnit) => {
    const normalized = nextUnit === 'F' ? 'F' : 'C';
    setUnitState(normalized);
    saveTemperatureUnit(normalized);
  }, []);

  const loadWeather = useCallback(async (targetCity, { isRefresh = false } = {}) => {
    if (!targetCity) return;

    if (abortRef.current) {
      abortRef.current.abort();
    }

    const controller = new AbortController();
    abortRef.current = controller;

    if (isRefresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    setError(null);

    try {
      const raw = await fetchWeatherByCoordinates(
        targetCity.latitude,
        targetCity.longitude,
        controller.signal
      );
      const transformed = transformWeatherData(raw);
      setWeather(transformed);
      setError(null);
    } catch (err) {
      if (err.name === 'AbortError') {
        return;
      }
      setError(err.message || 'Failed to load weather information.');
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    }
  }, []);

  // Fetch weather whenever the active city changes
  useEffect(() => {
    loadWeather(city);
    return () => {
      if (abortRef.current) {
        abortRef.current.abort();
      }
    };
  }, [city, loadWeather]);

  // On initial visit (when user has no saved city), silently try automatic geolocation.
  // If granted, seamlessly switch to the user's detected city; if denied, Muscat stays active.
  useEffect(() => {
    if (didBootstrapGeoRef.current || userSelectedManuallyRef.current) {
      return;
    }
    didBootstrapGeoRef.current = true;

    detectLocation({ silent: true }).then((detectedCity) => {
      if (detectedCity && !userSelectedManuallyRef.current) {
        setCity(detectedCity);
        saveLastCity(detectedCity);
      }
    });
  }, [detectLocation]);

  const selectCity = useCallback(
    (nextCity) => {
      if (!nextCity) return;
      userSelectedManuallyRef.current = true;
      clearGeoError();
      setCity(nextCity);
      saveLastCity(nextCity);
    },
    [clearGeoError]
  );

  const locateMe = useCallback(async () => {
    const detectedCity = await detectLocation({ silent: false });
    if (detectedCity) {
      userSelectedManuallyRef.current = true;
      setCity(detectedCity);
      saveLastCity(detectedCity);
    }
  }, [detectLocation]);

  const refreshWeather = useCallback(() => {
    loadWeather(city, { isRefresh: Boolean(weather) });
  }, [city, weather, loadWeather]);

  return {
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
  };
}
