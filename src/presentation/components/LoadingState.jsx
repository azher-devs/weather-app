import React from 'react';

export default function LoadingState() {
  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 animate-pulse"
      role="status"
      aria-label="Loading weather forecast"
    >
      {/* Left Column Skeleton */}
      <div className="lg:col-span-7 space-y-7">
        {/* Hero Card Skeleton */}
        <div className="bg-sun/80 neo-card-lg p-6 sm:p-8 h-64 flex flex-col justify-between">
          <div className="h-7 w-44 rounded-md bg-ink/15" />
          <div className="flex items-center justify-between">
            <div className="space-y-3">
              <div className="h-16 w-40 rounded-md bg-ink/15" />
              <div className="h-6 w-32 rounded-md bg-ink/15" />
              <div className="h-4 w-36 rounded-md bg-ink/15" />
            </div>
            <div className="w-28 h-28 rounded-full bg-ink/10" />
          </div>
        </div>

        {/* Hourly Forecast Skeleton */}
        <div>
          <div className="h-7 w-44 rounded-md bg-ink/15 mb-4" />
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className={`neo-card h-36 ${idx === 0 ? 'bg-sun/70' : 'bg-white'}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right Column Skeleton */}
      <div className="lg:col-span-5 space-y-7">
        {/* Weather Details 2x2 Skeleton */}
        <div>
          <div className="h-7 w-40 rounded-md bg-ink/15 mb-4" />
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-sky-soft/80 neo-card h-24" />
            <div className="bg-white neo-card h-24" />
            <div className="bg-white neo-card h-24" />
            <div className="bg-sky-soft/80 neo-card h-24" />
          </div>
        </div>

        {/* 7-Day Forecast Skeleton */}
        <div className="bg-cream-card neo-card-lg p-6 space-y-3.5">
          <div className="h-6 w-36 rounded-md bg-ink/15 mb-4" />
          {Array.from({ length: 7 }).map((_, idx) => (
            <div
              key={idx}
              className={`h-10 rounded-lg ${idx === 0 ? 'bg-sun/70' : 'bg-ink/10'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
