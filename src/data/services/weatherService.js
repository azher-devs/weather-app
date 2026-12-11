const WEATHER_API_BASE = 'https://api.open-meteo.com/v1/forecast';

/**
 * Fetch current, hourly, and 7-day daily weather data from Open-Meteo.
 * Always fetches temperatures in Celsius so unit toggles require zero network calls.
 *
 * @param {number} latitude
 * @param {number} longitude
 * @param {AbortSignal} [signal]
 * @returns {Promise<object>} Raw Open-Meteo API payload
 */
export async function fetchWeatherByCoordinates(latitude, longitude, signal) {
  if (typeof latitude !== 'number' || typeof longitude !== 'number' || Number.isNaN(latitude) || Number.isNaN(longitude)) {
    throw new Error('Invalid coordinates provided for weather request.');
  }

  const params = new URLSearchParams({
    latitude: latitude.toFixed(4),
    longitude: longitude.toFixed(4),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'weather_code',
      'surface_pressure',
      'wind_speed_10m',
      'wind_direction_10m',
    ].join(','),
    hourly: [
      'temperature_2m',
      'precipitation_probability',
      'weather_code',
      'is_day',
      'uv_index',
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'sunrise',
      'sunset',
      'uv_index_max',
      'precipitation_probability_max',
    ].join(','),
    wind_speed_unit: 'kmh',
    timezone: 'auto',
    forecast_days: '7',
  });

  let response;
  try {
    response = await fetch(`${WEATHER_API_BASE}?${params.toString()}`, { signal });
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error;
    }
    throw new Error('Unable to reach the weather service. Please check your internet connection.');
  }

  if (!response.ok) {
    throw new Error(`Weather service returned an error (HTTP ${response.status}).`);
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(data.reason || 'Weather service reported an error.');
  }

  if (!data.current || !data.hourly || !data.daily) {
    throw new Error('Incomplete weather data received from the weather service.');
  }

  return data;
}
