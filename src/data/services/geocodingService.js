const GEOCODING_API_BASE = 'https://geocoding-api.open-meteo.com/v1/search';
const REVERSE_GEOCODING_API = 'https://api.bigdatacloud.net/data/reverse-geocode-client';

/**
 * Search for cities by name using the Open-Meteo Geocoding API.
 *
 * @param {string} query
 * @param {AbortSignal} [signal]
 * @returns {Promise<Array<object>>} Normalized list of city candidates
 */
export async function searchCities(query, signal) {
  const trimmed = query.trim();
  if (trimmed.length < 2) {
    return [];
  }

  const params = new URLSearchParams({
    name: trimmed,
    count: '6',
    language: 'en',
    format: 'json',
  });

  let response;
  try {
    response = await fetch(`${GEOCODING_API_BASE}?${params.toString()}`, { signal });
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error;
    }
    throw new Error('Unable to search cities. Please check your internet connection.');
  }

  if (!response.ok) {
    throw new Error(`City search failed (HTTP ${response.status}).`);
  }

  const data = await response.json();

  if (!Array.isArray(data.results)) {
    return [];
  }

  return data.results.map((item) => ({
    id: `${item.id ?? `${item.latitude.toFixed(3)}_${item.longitude.toFixed(3)}`}`,
    name: item.name,
    admin1: item.admin1 || '',
    country: item.country || '',
    countryCode: item.country_code || '',
    latitude: item.latitude,
    longitude: item.longitude,
    timezone: item.timezone || 'auto',
  }));
}

/**
 * Resolve a human-readable city and country name from coordinates.
 * Falls back gracefully if the reverse geocoding endpoint is unavailable.
 *
 * @param {number} latitude
 * @param {number} longitude
 * @returns {Promise<object>}
 */
export async function reverseGeocodeCoordinates(latitude, longitude) {
  const fallback = {
    id: `geo_${latitude.toFixed(3)}_${longitude.toFixed(3)}`,
    name: 'Current Location',
    admin1: '',
    country: `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`,
    countryCode: '',
    latitude,
    longitude,
  };

  try {
    const params = new URLSearchParams({
      latitude: String(latitude),
      longitude: String(longitude),
      localityLanguage: 'en',
    });

    const response = await fetch(`${REVERSE_GEOCODING_API}?${params.toString()}`);
    if (!response.ok) {
      return fallback;
    }

    const data = await response.json();
    const cityName = data.city || data.locality || data.principalSubdivision;
    const countryName = data.countryName || '';

    if (!cityName) {
      return fallback;
    }

    return {
      id: `geo_${latitude.toFixed(3)}_${longitude.toFixed(3)}`,
      name: cityName,
      admin1: data.principalSubdivision || '',
      country: countryName,
      countryCode: data.countryCode || '',
      latitude,
      longitude,
    };
  } catch {
    return fallback;
  }
}
