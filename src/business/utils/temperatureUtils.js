/**
 * Convert Celsius to Fahrenheit.
 * @param {number} celsius
 * @returns {number}
 */
export function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

/**
 * Convert a Celsius value to the target unit ('C' | 'F') and round to integer.
 * @param {number} celsius
 * @param {'C' | 'F'} unit
 * @returns {number}
 */
export function convertTemperature(celsius, unit = 'C') {
  if (typeof celsius !== 'number' || Number.isNaN(celsius)) {
    return 0;
  }
  const value = unit === 'F' ? celsiusToFahrenheit(celsius) : celsius;
  return Math.round(value);
}

/**
 * Format a Celsius temperature into a display string such as "28°C" or "82°F".
 * @param {number} celsius
 * @param {'C' | 'F'} unit
 * @returns {string}
 */
export function formatTemperature(celsius, unit = 'C') {
  const value = convertTemperature(celsius, unit);
  return `${value}°${unit}`;
}

/**
 * Format wind speed in km/h (or mph if Fahrenheit is active).
 * @param {number} kmh
 * @param {'C' | 'F'} unit
 * @returns {string}
 */
export function formatWindSpeed(kmh, unit = 'C') {
  if (typeof kmh !== 'number' || Number.isNaN(kmh)) {
    return unit === 'F' ? '0 mph' : '0 km/h';
  }
  if (unit === 'F') {
    return `${Math.round(kmh * 0.621371)} mph`;
  }
  return `${Math.round(kmh)} km/h`;
}
