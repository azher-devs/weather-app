import { mapWeatherCode } from './weatherCodeMapper';

export const DEFAULT_CITY = {
  id: 'default_muscat_om',
  name: 'Muscat',
  admin1: 'Muscat',
  country: 'Oman',
  countryCode: 'OM',
  latitude: 23.588,
  longitude: 58.3829,
};

/**
 * Format city display label like "Muscat, Oman".
 * @param {object} city
 * @returns {string}
 */
export function formatCityLabel(city) {
  if (!city) return '';
  if (city.country && city.country !== city.name) {
    return `${city.name}, ${city.country}`;
  }
  return city.name;
}

/**
 * Convert wind bearing in degrees into 8-point compass direction.
 * @param {number} degrees
 * @returns {string}
 */
export function getWindCompassDirection(degrees) {
  if (typeof degrees !== 'number' || Number.isNaN(degrees)) return 'N';
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(((degrees % 360) + 360) % 360 / 45) % 8;
  return directions[index];
}

/**
 * Determine UV Index risk classification and visual tone.
 * @param {number} uv
 * @returns {{ label: string, badgeClass: string }}
 */
export function getUvRiskInfo(uv) {
  const rounded = typeof uv === 'number' && !Number.isNaN(uv) ? Math.round(uv) : 0;
  if (rounded <= 2) {
    return { label: 'Low', badgeClass: 'bg-mint text-ink' };
  }
  if (rounded <= 5) {
    return { label: 'Moderate', badgeClass: 'bg-sun text-ink' };
  }
  if (rounded <= 7) {
    return { label: 'High', badgeClass: 'bg-sun text-ink' };
  }
  if (rounded <= 10) {
    return { label: 'Very High', badgeClass: 'bg-coral text-ink' };
  }
  return { label: 'Extreme', badgeClass: 'bg-coral text-ink' };
}

/**
 * Format an Open-Meteo local ISO timestamp (e.g., "2026-12-09T16:00") into "4 PM".
 * Avoids Date timezone shifting by parsing the wall-clock hour directly.
 * @param {string} isoString
 * @returns {string}
 */
export function formatHourLabel(isoString) {
  if (!isoString || !isoString.includes('T')) return '--';
  const timePart = isoString.split('T')[1];
  const hour24 = Number.parseInt(timePart.split(':')[0], 10);
  if (Number.isNaN(hour24)) return '--';
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12} ${period}`;
}

/**
 * Format an Open-Meteo local ISO timestamp (e.g., "2026-12-09T06:34") into "6:34 AM".
 * @param {string} isoString
 * @returns {string}
 */
export function formatClockTime(isoString) {
  if (!isoString || !isoString.includes('T')) return '--:--';
  const timePart = isoString.split('T')[1];
  const [hourStr, minuteStr] = timePart.split(':');
  const hour24 = Number.parseInt(hourStr, 10);
  if (Number.isNaN(hour24)) return '--:--';
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${minuteStr ?? '00'} ${period}`;
}

/**
 * Format an ISO date string (e.g., "2026-12-09") into a short weekday name ("Wed").
 * Uses UTC noon to prevent local timezone offset from shifting the calendar day.
 * @param {string} isoDate
 * @returns {string}
 */
export function formatShortDay(isoDate) {
  if (!isoDate) return '---';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return '---';
  const date = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    timeZone: 'UTC',
  }).format(date);
}

/**
 * Transform raw Open-Meteo API payload into structured application domain data.
 * @param {object} raw
 * @returns {object}
 */
export function transformWeatherData(raw) {
  const { current, hourly, daily } = raw;

  // Locate the hourly index corresponding to current.time (matched by YYYY-MM-DDTHH)
  const currentHourPrefix = typeof current.time === 'string' ? current.time.slice(0, 13) : '';
  let startIndex = hourly.time.findIndex((t) => t.startsWith(currentHourPrefix));
  if (startIndex < 0) {
    startIndex = 0;
  }

  const currentUvRaw =
    hourly.uv_index && typeof hourly.uv_index[startIndex] === 'number'
      ? hourly.uv_index[startIndex]
      : daily.uv_index_max?.[0] ?? 0;

  const currentCondition = mapWeatherCode(current.weather_code, current.is_day);

  const hourlyForecast = hourly.time
    .slice(startIndex, startIndex + 24)
    .map((time, offset) => {
      const idx = startIndex + offset;
      const isDay = hourly.is_day ? hourly.is_day[idx] : 1;
      const condition = mapWeatherCode(hourly.weather_code[idx], isDay);
      return {
        time,
        label: offset === 0 ? 'Now' : formatHourLabel(time),
        isNow: offset === 0,
        temperatureC: offset === 0 ? current.temperature_2m : hourly.temperature_2m[idx],
        precipitationProbability: hourly.precipitation_probability?.[idx] ?? 0,
        weatherCode: hourly.weather_code[idx],
        conditionLabel: condition.label,
        icon: condition.icon,
      };
    });

  const dailyForecast = daily.time.slice(0, 7).map((date, idx) => {
    const condition = mapWeatherCode(daily.weather_code[idx], true);
    return {
      date,
      dayName: formatShortDay(date),
      isToday: idx === 0,
      maxTempC: daily.temperature_2m_max[idx],
      minTempC: daily.temperature_2m_min[idx],
      precipitationProbability: daily.precipitation_probability_max?.[idx] ?? 0,
      uvIndexMax: daily.uv_index_max?.[idx] ?? 0,
      sunrise: formatClockTime(daily.sunrise?.[idx]),
      sunset: formatClockTime(daily.sunset?.[idx]),
      weatherCode: daily.weather_code[idx],
      conditionLabel: condition.label,
      icon: condition.icon,
    };
  });

  const today = dailyForecast[0] || {
    maxTempC: current.temperature_2m,
    minTempC: current.temperature_2m,
    sunrise: '--:--',
    sunset: '--:--',
  };

  return {
    timezone: raw.timezone || 'UTC',
    timezoneAbbreviation: raw.timezone_abbreviation || '',
    fetchedAt: new Date(),
    current: {
      temperatureC: current.temperature_2m,
      apparentTemperatureC: current.apparent_temperature,
      highTempC: today.maxTempC,
      lowTempC: today.minTempC,
      humidity: Math.round(current.relative_humidity_2m ?? 0),
      windSpeedKmh: current.wind_speed_10m ?? 0,
      windDirectionDeg: current.wind_direction_10m ?? 0,
      windDirectionCompass: getWindCompassDirection(current.wind_direction_10m),
      pressureHpa: Math.round(current.surface_pressure ?? 0),
      uvIndex: Math.round(currentUvRaw),
      uvRisk: getUvRiskInfo(currentUvRaw),
      isDay: Boolean(current.is_day),
      conditionLabel: currentCondition.label,
      icon: currentCondition.icon,
      sunrise: today.sunrise,
      sunset: today.sunset,
    },
    hourly: hourlyForecast,
    daily: dailyForecast,
  };
}
