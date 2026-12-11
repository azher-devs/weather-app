import React from 'react';

/**
 * Custom Neo-Brutalist outlined weather icons matching the reference visual identity:
 * crisp thick #171717 strokes, #FFD43B sun/moon accents, #FFFFFF clouds, and #A8D8EA precipitation.
 */
export default function WeatherIcon({ icon = 'partly-cloudy-day', size = 'compact', className = '' }) {
  const isHero = size === 'hero';
  const strokeWidth = isHero ? 3.2 : 2.6;
  const sizeClass = isHero ? 'w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44' : 'w-9 h-9';

  switch (icon) {
    case 'clear-day':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={`${sizeClass} ${className}`} aria-hidden="true">
          <circle cx="32" cy="32" r="13" fill="#FFD43B" stroke="#171717" strokeWidth={strokeWidth} />
          <g stroke="#171717" strokeWidth={strokeWidth} strokeLinecap="round">
            <line x1="32" y1="7" x2="32" y2="13" />
            <line x1="32" y1="51" x2="32" y2="57" />
            <line x1="7" y1="32" x2="13" y2="32" />
            <line x1="51" y1="32" x2="57" y2="32" />
            <line x1="14.3" y1="14.3" x2="18.6" y2="18.6" />
            <line x1="45.4" y1="45.4" x2="49.7" y2="49.7" />
            <line x1="49.7" y1="14.3" x2="45.4" y2="18.6" />
            <line x1="18.6" y1="45.4" x2="14.3" y2="49.7" />
          </g>
        </svg>
      );

    case 'clear-night':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={`${sizeClass} ${className}`} aria-hidden="true">
          <path
            d="M44.5 39.2A16.5 16.5 0 0 1 24.8 19.5a16.5 16.5 0 1 0 19.7 19.7Z"
            fill={isHero ? '#FFFFFF' : '#FFD43B'}
            stroke="#171717"
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <circle cx="44" cy="18" r="2.2" fill="#171717" />
          <circle cx="50" cy="26" r="1.6" fill="#171717" />
        </svg>
      );

    case 'partly-cloudy-day':
      return (
        <svg viewBox="0 0 76 64" fill="none" className={`${sizeClass} ${className}`} aria-hidden="true">
          {/* Sun behind cloud */}
          <circle cx="48" cy="24" r="11" fill="#FFD43B" stroke="#171717" strokeWidth={strokeWidth} />
          <g stroke="#171717" strokeWidth={strokeWidth} strokeLinecap="round">
            <line x1="48" y1="5" x2="48" y2="9" />
            <line x1="63" y1="24" x2="67" y2="24" />
            <line x1="59" y1="13" x2="62" y2="10" />
            <line x1="37" y1="13" x2="34" y2="10" />
            <line x1="59" y1="35" x2="62" y2="38" />
          </g>
          {/* Crisp white foreground cloud */}
          <path
            d="M21 50h30a10.5 10.5 0 0 0 1.4-20.9A14.5 14.5 0 0 0 24.2 26a11 11 0 0 0-3.2 24Z"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'partly-cloudy-night':
      return (
        <svg viewBox="0 0 76 64" fill="none" className={`${sizeClass} ${className}`} aria-hidden="true">
          <path
            d="M57.5 29A11.5 11.5 0 0 1 44 15.5a11.5 11.5 0 1 0 13.5 13.5Z"
            fill="#FFD43B"
            stroke="#171717"
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <path
            d="M20 50h30a10 10 0 0 0 1.3-19.9A14 14 0 0 0 24 27.5 10.5 10.5 0 0 0 20 50Z"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'cloudy':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={`${sizeClass} ${className}`} aria-hidden="true">
          <path
            d="M17 47h30a10 10 0 0 0 1.6-19.9A14 14 0 0 0 21.4 25a10.5 10.5 0 0 0-4.4 22Z"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'fog':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={`${sizeClass} ${className}`} aria-hidden="true">
          <path
            d="M18 37h28a8.5 8.5 0 0 0 1.4-16.9A12 12 0 0 0 24 18.5a9 9 0 0 0-6 18.5Z"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <g stroke="#171717" strokeWidth={strokeWidth} strokeLinecap="round">
            <line x1="14" y1="45" x2="50" y2="45" />
            <line x1="20" y1="53" x2="44" y2="53" />
          </g>
        </svg>
      );

    case 'drizzle':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={`${sizeClass} ${className}`} aria-hidden="true">
          <path
            d="M17 39h30a9 9 0 0 0 1.4-17.9A13 13 0 0 0 23 19.5 9.5 9.5 0 0 0 17 39Z"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <g stroke="#171717" strokeWidth={strokeWidth} strokeLinecap="round">
            <line x1="24" y1="46" x2="22" y2="52" />
            <line x1="34" y1="46" x2="32" y2="52" />
            <line x1="44" y1="46" x2="42" y2="52" />
          </g>
        </svg>
      );

    case 'rain':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={`${sizeClass} ${className}`} aria-hidden="true">
          <path
            d="M17 38h30a9 9 0 0 0 1.4-17.9A13 13 0 0 0 23 18.5 9.5 9.5 0 0 0 17 38Z"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <g stroke="#171717" strokeWidth={strokeWidth} strokeLinecap="round">
            <line x1="22" y1="44" x2="19" y2="54" />
            <line x1="32" y1="44" x2="29" y2="54" />
            <line x1="42" y1="44" x2="39" y2="54" />
          </g>
        </svg>
      );

    case 'snow':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={`${sizeClass} ${className}`} aria-hidden="true">
          <path
            d="M17 38h30a9 9 0 0 0 1.4-17.9A13 13 0 0 0 23 18.5 9.5 9.5 0 0 0 17 38Z"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <g fill="#A8D8EA" stroke="#171717" strokeWidth={2}>
            <circle cx="22" cy="48" r="2.6" />
            <circle cx="32" cy="52" r="2.6" />
            <circle cx="42" cy="48" r="2.6" />
          </g>
        </svg>
      );

    case 'thunderstorm':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={`${sizeClass} ${className}`} aria-hidden="true">
          <path
            d="M17 37h30a9 9 0 0 0 1.4-17.9A13 13 0 0 0 23 17.5 9.5 9.5 0 0 0 17 37Z"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <polygon
            points="34,37 26,48 33,48 30,58 41,45 34,45"
            fill="#FFD43B"
            stroke="#171717"
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={`${sizeClass} ${className}`} aria-hidden="true">
          <path
            d="M17 47h30a10 10 0 0 0 1.6-19.9A14 14 0 0 0 21.4 25a10.5 10.5 0 0 0-4.4 22Z"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
