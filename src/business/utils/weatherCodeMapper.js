/**
 * Maps Open-Meteo WMO Weather interpretation codes (0-99) to readable labels and icon types.
 * Reference: https://open-meteo.com/en/docs
 */

const WMO_CODES = {
  0: { label: 'Clear Sky', dayIcon: 'clear-day', nightIcon: 'clear-night' },
  1: { label: 'Mainly Clear', dayIcon: 'clear-day', nightIcon: 'clear-night' },
  2: { label: 'Partly Cloudy', dayIcon: 'partly-cloudy-day', nightIcon: 'partly-cloudy-night' },
  3: { label: 'Overcast', dayIcon: 'cloudy', nightIcon: 'cloudy' },
  45: { label: 'Foggy', dayIcon: 'fog', nightIcon: 'fog' },
  48: { label: 'Rime Fog', dayIcon: 'fog', nightIcon: 'fog' },
  51: { label: 'Light Drizzle', dayIcon: 'drizzle', nightIcon: 'drizzle' },
  53: { label: 'Moderate Drizzle', dayIcon: 'drizzle', nightIcon: 'drizzle' },
  55: { label: 'Dense Drizzle', dayIcon: 'drizzle', nightIcon: 'drizzle' },
  56: { label: 'Freezing Drizzle', dayIcon: 'drizzle', nightIcon: 'drizzle' },
  57: { label: 'Heavy Freezing Drizzle', dayIcon: 'drizzle', nightIcon: 'drizzle' },
  61: { label: 'Light Rain', dayIcon: 'rain', nightIcon: 'rain' },
  63: { label: 'Moderate Rain', dayIcon: 'rain', nightIcon: 'rain' },
  65: { label: 'Heavy Rain', dayIcon: 'rain', nightIcon: 'rain' },
  66: { label: 'Freezing Rain', dayIcon: 'rain', nightIcon: 'rain' },
  67: { label: 'Heavy Freezing Rain', dayIcon: 'rain', nightIcon: 'rain' },
  71: { label: 'Light Snow', dayIcon: 'snow', nightIcon: 'snow' },
  73: { label: 'Moderate Snow', dayIcon: 'snow', nightIcon: 'snow' },
  75: { label: 'Heavy Snow', dayIcon: 'snow', nightIcon: 'snow' },
  77: { label: 'Snow Grains', dayIcon: 'snow', nightIcon: 'snow' },
  80: { label: 'Rain Showers', dayIcon: 'rain', nightIcon: 'rain' },
  81: { label: 'Moderate Showers', dayIcon: 'rain', nightIcon: 'rain' },
  82: { label: 'Heavy Showers', dayIcon: 'rain', nightIcon: 'rain' },
  85: { label: 'Snow Showers', dayIcon: 'snow', nightIcon: 'snow' },
  86: { label: 'Heavy Snow Showers', dayIcon: 'snow', nightIcon: 'snow' },
  95: { label: 'Thunderstorm', dayIcon: 'thunderstorm', nightIcon: 'thunderstorm' },
  96: { label: 'Thunderstorm & Hail', dayIcon: 'thunderstorm', nightIcon: 'thunderstorm' },
  99: { label: 'Severe Thunderstorm', dayIcon: 'thunderstorm', nightIcon: 'thunderstorm' },
};

/**
 * Resolve WMO weather code into description and icon key.
 * @param {number} code
 * @param {boolean|number} [isDay=true]
 * @returns {{ label: string, icon: string }}
 */
export function mapWeatherCode(code, isDay = true) {
  const entry = WMO_CODES[code] || {
    label: 'Unknown',
    dayIcon: 'cloudy',
    nightIcon: 'cloudy',
  };
  const daytime = Boolean(isDay);
  return {
    label: entry.label,
    icon: daytime ? entry.dayIcon : entry.nightIcon,
  };
}
