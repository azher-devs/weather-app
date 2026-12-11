# Weather.

## Overview

**Weather.** is a simple, responsive React weather web app powered by the Open-Meteo API. It gives users quick access to live weather, hourly forecasts, and 7-day outlooks for cities around the world without needing an API key or backend.

Users can:

- Check current weather, feels-like temperature, high/low, and sunrise/sunset times.
- View humidity, wind speed and direction, pressure, and UV index.
- Browse 24-hour and 7-day forecasts with rain probability.
- Search any city or use browser geolocation.
- Switch between `°C` and `°F` and save favorite cities locally.

---

## Screens

### Main Dashboard (Desktop)

![Main Dashboard (Desktop)](docs/screenshots/desktop-dashboard.png)

### City Search & Autocomplete Dropdown

![City Search & Autocomplete Dropdown](docs/screenshots/city-search.png)

### Favorite Cities Drawer
Slide-over side panel opened from the navbar bookmark button, displaying saved locations, an active city badge, one-click city switching, and individual delete controls backed by `localStorage`.

![Favorite Cities Drawer](docs/screenshots/favorite-cities.png)

### Responsive Mobile View
Single-column mobile layout (`390×844`) with a compact two-row header, bookmark count badge, full-width Current Weather card, and horizontally scrollable Hourly Forecast cards.

![Responsive Mobile View](docs/screenshots/mobile-view.png)

---

## Features

### Current Weather
- Displays active city and country label, large current temperature, apparent ("Feels like") temperature, daily high/low temperatures, and mapped WMO weather condition descriptions.
- Renders custom thick-stroked Neo-Brutalist SVG weather illustrations that adapt to daytime and nighttime (`is_day`) conditions.
- Shows daily sunrise and sunset clock times formatted in the city's local timezone.
- Includes quick-action buttons on the card for manual weather refresh and bookmarking the current city.

### Weather Details
- **Humidity**: Relative humidity percentage (`%`).
- **Wind**: Wind speed (`km/h` in Celsius mode, `mph` in Fahrenheit mode) paired with an 8-point compass direction badge (`N`, `NE`, `E`, `SE`, `S`, `SW`, `W`, `NW`).
- **Pressure**: Surface atmospheric pressure in hectopascals (`hPa`).
- **UV Index**: Current hourly UV index value with a dynamic risk badge (`Low`, `Moderate`, `High`, `Very High`, `Extreme`).

### Hourly Forecast
- Displays the next 24 hours starting from the active location's current local hour (`Now`, highlighted in yellow).
- Each card shows the hour label, weather condition icon, temperature, and precipitation probability (`%`).
- Supports horizontal scrolling with snap alignment across all screen sizes and left/right scroll buttons on larger screens.

### 7-Day Forecast
- Displays a 7-day forecast card with today's row highlighted in yellow.
- Lists short weekday names, weather condition icons, maximum daily precipitation probability (`%`), and high/low temperature pairs.

### City Search
- Debounced (300 ms) city search powered by the Open-Meteo Geocoding API (up to 6 results per query).
- Cancels in-flight stale requests using `AbortController`.
- Supports keyboard navigation (`ArrowDown`, `ArrowUp`, `Enter`, `Escape`), outside-click dismissal, input clearing, and clear empty-result / error feedback.

### Favorite Cities
- Slide-over drawer accessible from the navbar bookmark button (with a live count badge when cities are saved).
- Supports saving the active city from either the Current Weather card or the drawer, switching to any saved city in one click, and removing individual cities.

### Temperature Unit Conversion
- Segmented `°C` / `°F` toggle in the navigation bar.
- Fetches base weather data in Celsius and converts temperatures and wind speeds client-side instantaneously without triggering additional network requests.

### Geolocation
- Automatically attempts Browser Geolocation on initial load when no previously selected city is saved, falling back to **Muscat, Oman** if permission is denied, unavailable, or times out.
- Provides an on-demand location button inside the search bar that resolves coordinates into a readable city/country label via client-side reverse geocoding and displays a dismissible status notice on error.

### Local Storage
- Persists favorite cities (`neo_weather_favorites_v1`), selected temperature unit (`neo_weather_unit_v1`), and last viewed city (`neo_weather_last_city_v1`) in `window.localStorage` with defensive error handling.

---

## Architecture

The application implements a **Three-Tier Frontend Architecture** that separates UI rendering, application logic, and external data access into distinct layers.

### Presentation Layer (`src/presentation/`)
- Contains all React UI components (`Navbar`, `SearchBar`, `CurrentWeather`, `WeatherDetails`, `HourlyForecast`, `DailyForecast`, `FavoriteCities`, `LoadingState`, `WeatherIcon`, `BackgroundDecor`) and the main page container (`WeatherDashboard`).
- Responsible strictly for rendering weather data, handling user interactions, and managing transient UI state (such as search dropdown focus and drawer visibility).
- Does not perform direct `fetch` calls or access `localStorage`.

### Business Logic Layer (`src/business/`)
- Encapsulates application workflows and state inside custom React hooks (`useWeather`, `useCitySearch`, `useFavorites`, `useGeolocation`).
- Contains pure utility modules (`weatherUtils`, `weatherCodeMapper`, `temperatureUtils`) responsible for transforming raw Open-Meteo payloads into UI-ready domain objects, mapping WMO codes to labels and icons, classifying UV risk, deriving compass directions, and converting temperature and wind units.
- Coordinates all communication between the Presentation Layer and the Data Access Layer.

### Data Access Layer (`src/data/`)
- Pure JavaScript modules with zero React dependencies.
- Centralizes external HTTP requests in `weatherService.js` (Open-Meteo Forecast API) and `geocodingService.js` (Open-Meteo Geocoding API and BigDataCloud reverse geocoding), including HTTP validation and error normalization.
- Encapsulates all `localStorage` read/write operations in `favoritesStorage.js`.

### Layer Communication

Data flows unidirectionally: presentation components invoke handlers and read state exposed by custom hooks in the Business Logic Layer; those hooks delegate network and storage operations to the Data Access Layer, transform returned payloads into structured domain models, and propagate updated state back to the UI.

```mermaid
flowchart TD
    subgraph Tier1["Tier 1: Presentation Layer (src/presentation)"]
        Dashboard["WeatherDashboard.jsx"]
        UI["UI Components (Navbar, SearchBar, CurrentWeather, WeatherDetails, HourlyForecast, DailyForecast, FavoriteCities)"]
        Dashboard --> UI
    end

    subgraph Tier2["Tier 2: Business Logic Layer (src/business)"]
        Hooks["Custom Hooks (useWeather, useCitySearch, useFavorites, useGeolocation)"]
        Utils["Utilities (weatherUtils, weatherCodeMapper, temperatureUtils)"]
        Hooks --> Utils
    end

    subgraph Tier3["Tier 3: Data Access Layer (src/data)"]
        WeatherSvc["weatherService.js"]
        GeoSvc["geocodingService.js"]
        Storage["favoritesStorage.js"]
    end

    subgraph External["External APIs & Browser APIs"]
        OpenMeteoWeather["Open-Meteo Forecast API"]
        OpenMeteoGeo["Open-Meteo Geocoding API"]
        ReverseGeo["BigDataCloud Reverse Geocode API"]
        BrowserAPIs["Browser Geolocation & LocalStorage"]
    end

    Dashboard --> Hooks
    Hooks --> WeatherSvc
    Hooks --> GeoSvc
    Hooks --> Storage
    Hooks --> BrowserAPIs
    WeatherSvc --> OpenMeteoWeather
    GeoSvc --> OpenMeteoGeo
    GeoSvc --> ReverseGeo
    Storage --> BrowserAPIs
```

---

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React (`^19.0.0`) | UI component development and hook-based state management |
| Vite (`^6.1.0`) | Development server and production bundling (`@vitejs/plugin-react`) |
| JavaScript (ES6+) | Application logic, custom hooks, utilities, and data services |
| Tailwind CSS (`^4.0.0`) | Utility-first styling and `@theme` design tokens (`@tailwindcss/vite`) |
| Lucide React (`^0.475.0`) | Consistent UI chrome and metric icons |
| Open-Meteo Forecast API | Real-time current, hourly, and 7-day weather data |
| Open-Meteo Geocoding API | Forward city search and coordinate lookup |
| BigDataCloud Reverse Geocode API | Client-side coordinate-to-city name resolution for geolocation |
| Browser Geolocation API | Automatic and on-demand user location detection |
| Web LocalStorage API | Client-side persistence for favorites, unit preference, and last city |

---

## Project Structure

```text
Weather app/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
├── docs/
│   └── screenshots/
│       ├── desktop-dashboard.png
│       ├── city-search.png
│       ├── favorite-cities.png
│       └── mobile-view.png
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── presentation/
    │   ├── pages/
    │   │   └── WeatherDashboard.jsx
    │   └── components/
    │       ├── BackgroundDecor.jsx
    │       ├── CurrentWeather.jsx
    │       ├── DailyForecast.jsx
    │       ├── FavoriteCities.jsx
    │       ├── HourlyForecast.jsx
    │       ├── LoadingState.jsx
    │       ├── Navbar.jsx
    │       ├── SearchBar.jsx
    │       ├── WeatherDetails.jsx
    │       └── WeatherIcon.jsx
    ├── business/
    │   ├── hooks/
    │   │   ├── useCitySearch.js
    │   │   ├── useFavorites.js
    │   │   ├── useGeolocation.js
    │   │   └── useWeather.js
    │   └── utils/
    │       ├── temperatureUtils.js
    │       ├── weatherCodeMapper.js
    │       └── weatherUtils.js
    └── data/
        ├── services/
        │   ├── geocodingService.js
        │   └── weatherService.js
        └── storage/
            └── favoritesStorage.js
```

### Directory & File Responsibilities

- **`index.html` / `vite.config.js` / `package.json`**: HTML entry document (loading `Space Grotesk` and `DM Sans` fonts), Vite + React + Tailwind v4 build configuration, and project scripts (`dev`, `build`, `preview`).
- **`docs/screenshots/`**: Captured UI screenshots embedded in the `Screens` section of `README.md`.
- **`src/main.jsx` & `src/App.jsx`**: Application bootstrap mounting `WeatherDashboard` into `#root`.
- **`src/index.css`**: Central Tailwind CSS v4 `@theme` color/shadow/font tokens and reusable Neo-Brutalist utility classes (`.neo-card`, `.neo-card-lg`, `.neo-button`, `.neo-scroll`).
- **`src/presentation/pages/WeatherDashboard.jsx`**: Top-level page wiring business hooks to UI components and managing responsive layout, loading skeletons, and error banners.
- **`src/presentation/components/`**: Focused presentational components for navigation, debounced search, current weather hero card, 2×2 details grid, 24-hour strip, 7-day card, favorites slide-over drawer, skeleton loader, custom weather SVGs, and background framing graphics.
- **`src/business/hooks/`**: Custom React hooks coordinating weather fetching (`useWeather`), debounced city search (`useCitySearch`), saved cities (`useFavorites`), and browser location detection (`useGeolocation`).
- **`src/business/utils/`**: Pure formatting, transformation, WMO weather-code mapping, and unit conversion helpers.
- **`src/data/services/`**: External HTTP clients for Open-Meteo Forecast (`weatherService.js`) and geocoding/reverse-geocoding (`geocodingService.js`).
- **`src/data/storage/favoritesStorage.js`**: Safe `localStorage` persistence wrapper for favorite cities, unit selection, and last viewed city.
