const FAVORITES_KEY = 'neo_weather_favorites_v1';
const UNIT_KEY = 'neo_weather_unit_v1';
const LAST_CITY_KEY = 'neo_weather_last_city_v1';

function safeReadJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function safeWriteJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

export function loadFavoriteCities() {
  const items = safeReadJSON(FAVORITES_KEY, []);
  if (!Array.isArray(items)) return [];
  return items.filter(
    (city) =>
      city &&
      typeof city.name === 'string' &&
      typeof city.latitude === 'number' &&
      typeof city.longitude === 'number'
  );
}

export function saveFavoriteCities(cities) {
  safeWriteJSON(FAVORITES_KEY, cities);
}

export function loadTemperatureUnit() {
  try {
    const saved = window.localStorage.getItem(UNIT_KEY);
    return saved === 'F' ? 'F' : 'C';
  } catch {
    return 'C';
  }
}

export function saveTemperatureUnit(unit) {
  try {
    window.localStorage.setItem(UNIT_KEY, unit === 'F' ? 'F' : 'C');
  } catch {
    // Ignore storage errors
  }
}

export function loadLastCity() {
  const city = safeReadJSON(LAST_CITY_KEY, null);
  if (
    city &&
    typeof city.name === 'string' &&
    typeof city.latitude === 'number' &&
    typeof city.longitude === 'number'
  ) {
    return city;
  }
  return null;
}

export function saveLastCity(city) {
  if (!city) return;
  safeWriteJSON(LAST_CITY_KEY, city);
}
