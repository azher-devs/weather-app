import React from 'react';

/**
 * Subtle Neo-Brutalist graphic accents framing the canvas like the reference artwork:
 * diagonal yellow bands and a minimalist mountain + fort + palm silhouette at the bottom-left.
 */
export default function BackgroundDecor() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Top-left yellow diagonal accent */}
      <svg
        className="absolute -left-8 top-28 hidden w-48 lg:block"
        viewBox="0 0 200 220"
        fill="none"
      >
        <polygon points="0,30 160,0 160,165 0,130" fill="#FFD43B" />
      </svg>

      {/* Bottom-right yellow diagonal accent */}
      <svg
        className="absolute -right-6 bottom-12 hidden w-44 lg:block"
        viewBox="0 0 180 220"
        fill="none"
      >
        <polygon points="40,0 180,35 180,210 10,160" fill="#FFD43B" />
      </svg>

      {/* Bottom-left minimalist landscape illustration (mountains, fort tower, palms) */}
      <svg
        className="absolute bottom-0 left-0 hidden w-[420px] xl:w-[500px] lg:block"
        viewBox="0 0 520 175"
        fill="none"
      >
        {/* Warm yellow diagonal backdrop */}
        <polygon points="0,12 185,68 185,175 0,175" fill="#FFD43B" />

        {/* Mountain peaks */}
        <path
          d="M0 175 L82 96 L124 128 L168 82 L228 148 L228 175 Z"
          fill="#FAF8F2"
          stroke="#171717"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Mountain shadow facets */}
        <path d="M82 96 L96 135 L124 128 L82 96 Z" fill="#171717" />
        <path d="M168 82 L144 134 L108 156 L68 175 L168 175 L168 145 L196 122 Z" fill="#171717" />

        {/* Fort tower */}
        <line x1="278" y1="24" x2="278" y2="66" stroke="#171717" strokeWidth="4" strokeLinecap="round" />
        <path
          d="M214 78 Q276 58 338 78 L344 175 L208 175 Z"
          fill="#FAF8F2"
          stroke="#171717"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Battlements / slits */}
        <g stroke="#171717" strokeWidth="3.2" strokeLinecap="round">
          <line x1="230" y1="86" x2="230" y2="96" />
          <line x1="248" y1="81" x2="248" y2="92" />
          <line x1="268" y1="78" x2="268" y2="89" />
          <line x1="288" y1="78" x2="288" y2="89" />
          <line x1="308" y1="81" x2="308" y2="92" />
          <line x1="324" y1="86" x2="324" y2="96" />
        </g>
        {/* Left side wall */}
        <rect
          x="166"
          y="124"
          width="48"
          height="51"
          fill="#FAF8F2"
          stroke="#171717"
          strokeWidth="3.2"
        />
        <line x1="184" y1="138" x2="184" y2="152" stroke="#171717" strokeWidth="3" strokeLinecap="round" />
        <line x1="198" y1="138" x2="198" y2="152" stroke="#171717" strokeWidth="3" strokeLinecap="round" />

        {/* Palm trees silhouette */}
        <g fill="#171717">
          {/* Palm 1 trunk & fronds */}
          <path d="M398 175 Q404 148 408 128 L416 130 Q412 150 407 175 Z" />
          <path d="M412 130 C395 112 372 112 358 122 C376 122 394 125 412 130 Z" />
          <path d="M412 130 C398 106 382 96 368 96 C384 106 398 116 412 130 Z" />
          <path d="M412 130 C412 104 416 92 426 84 C422 100 418 114 412 130 Z" />
          <path d="M412 130 C428 108 446 102 462 106 C444 112 428 119 412 130 Z" />
          <path d="M412 130 C434 120 452 126 466 138 C448 134 430 132 412 130 Z" />
          {/* Smaller palm 2 */}
          <path d="M454 175 Q456 162 459 152 L465 153 Q462 164 460 175 Z" />
          <path d="M462 153 C448 144 434 146 424 154 C438 152 450 152 462 153 Z" />
          <path d="M462 153 C460 138 464 130 472 126 C468 136 466 144 462 153 Z" />
          <path d="M462 153 C476 142 490 144 500 152 C486 150 474 151 462 153 Z" />
        </g>
      </svg>
    </div>
  );
}
