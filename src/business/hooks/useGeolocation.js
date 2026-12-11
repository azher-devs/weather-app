import { useState, useCallback } from 'react';
import { reverseGeocodeCoordinates } from '../../data/services/geocodingService';

/**
 * Custom hook wrapping the Browser Geolocation API and coordinate reverse-geocoding.
 */
export function useGeolocation() {
  const [isLocating, setIsLocating] = useState(false);
  const [geoError, setGeoError] = useState(null);

  const clearGeoError = useCallback(() => {
    setGeoError(null);
  }, []);

  const detectLocation = useCallback(({ silent = false } = {}) => {
    return new Promise((resolve) => {
      if (typeof navigator === 'undefined' || !navigator.geolocation) {
        if (!silent) {
          setGeoError('Geolocation is not supported by your browser.');
        }
        resolve(null);
        return;
      }

      setIsLocating(true);
      if (!silent) {
        setGeoError(null);
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          const city = await reverseGeocodeCoordinates(latitude, longitude);
          setIsLocating(false);
          setGeoError(null);
          resolve(city);
        },
        (error) => {
          setIsLocating(false);
          if (!silent) {
            if (error.code === error.PERMISSION_DENIED) {
              setGeoError('Location permission denied. Showing default city instead.');
            } else if (error.code === error.TIMEOUT) {
              setGeoError('Location request timed out. Try searching for your city.');
            } else {
              setGeoError('Unable to determine your location right now.');
            }
          }
          resolve(null);
        },
        {
          enableHighAccuracy: false,
          timeout: 6000,
          maximumAge: 300000,
        }
      );
    });
  }, []);

  return {
    isLocating,
    geoError,
    detectLocation,
    clearGeoError,
  };
}
