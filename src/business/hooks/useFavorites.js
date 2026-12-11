import { useState, useCallback, useEffect } from 'react';
import {
  loadFavoriteCities,
  saveFavoriteCities,
} from '../../data/storage/favoritesStorage';

function getCityKey(city) {
  if (!city) return '';
  return `${city.latitude.toFixed(2)}_${city.longitude.toFixed(2)}`;
}

/**
 * Custom hook managing favorite cities with LocalStorage persistence.
 */
export function useFavorites() {
  const [favorites, setFavorites] = useState(() => loadFavoriteCities());

  useEffect(() => {
    saveFavoriteCities(favorites);
  }, [favorites]);

  const isFavorite = useCallback(
    (city) => {
      if (!city) return false;
      const targetKey = getCityKey(city);
      return favorites.some((fav) => getCityKey(fav) === targetKey);
    },
    [favorites]
  );

  const toggleFavorite = useCallback((city) => {
    if (!city) return;
    const targetKey = getCityKey(city);
    setFavorites((prev) => {
      const exists = prev.some((fav) => getCityKey(fav) === targetKey);
      if (exists) {
        return prev.filter((fav) => getCityKey(fav) !== targetKey);
      }
      return [
        {
          id: city.id || targetKey,
          name: city.name,
          admin1: city.admin1 || '',
          country: city.country || '',
          countryCode: city.countryCode || '',
          latitude: city.latitude,
          longitude: city.longitude,
        },
        ...prev,
      ];
    });
  }, []);

  const removeFavorite = useCallback((city) => {
    const targetKey = getCityKey(city);
    setFavorites((prev) => prev.filter((fav) => getCityKey(fav) !== targetKey));
  }, []);

  return {
    favorites,
    isFavorite,
    toggleFavorite,
    removeFavorite,
  };
}
