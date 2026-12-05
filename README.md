# Skycast - Multi-Page React Weather App

Skycast is a responsive weather application built with React 19, React Router 7 and Vite (the standard `create-vite` React template with Oxlint). It shows the current temperature, humidity and conditions for six cities, and it remembers the user's temperature unit and theme between visits.

## Features

- Three routes handled on the client: Home (`/`), About (`/about`) and Contact (`/contact`)
- Shared `Navbar` that switches pages without a browser refresh
- Weather for a default city loads automatically when the Home page mounts
- Controlled city dropdown (six cities); picking a city fetches fresh data
- Celsius/Fahrenheit toggle and Light/Dark theme toggle, both saved in Local Storage
- Accessible contact form with `<label>` elements paired to each field by `htmlFor`/`id`

## API choice

The app uses the [Open-Meteo Forecast API](https://open-meteo.com/en/docs), a free third-party REST API. It was chosen because it does not need an account or an API key, so the project runs immediately after installation and there is no secret to hide from the public repository. Each request asks for three values: `temperature_2m`, `relative_humidity_2m` and `weather_code`. The weather code is translated into readable text in `src/services/weatherApi.js`. Open-Meteo is free for non-commercial use and asks for attribution, so the Home page shows a "Weather data by Open-Meteo.com" link.

## Requirements

- Node.js 20.19 or newer (required by Vite 8)
- npm (installed with Node.js)

## Local setup

```bash
# 1. Clone the repository
git clone https://github.com/Aryan9111/Weather.git
cd Weather

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the address printed in the terminal (usually `http://localhost:5173`).

Other commands:

```bash
npm run lint      # check the code with Oxlint
npm run build     # create a production build in /dist
npm run preview   # serve the production build locally
```

## Environment variables

No API key is required. One optional variable is supported:

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_WEATHER_API_URL` | `https://api.open-meteo.com/v1/forecast` | Overrides the weather endpoint |

To use it, copy `.env.example` to `.env` and edit the value. The `.env` file is ignored by Git.

## Project structure

```
src/
  components/   Navbar, CitySelect, UnitToggle, WeatherCard
  context/      settingsContext.js, SettingsProvider.jsx (unit and theme state)
  data/         cities.js (city list and default city)
  hooks/        useWeather (fetching), useLocalStorage (persistence), useSettings
  pages/        Home, About, Contact
  services/     weatherApi.js (request and weather-code lookup)
  styles/       index.css (CSS variables for light and dark themes)
  App.jsx       Route definitions
  main.jsx      Entry point (BrowserRouter and SettingsProvider)
```

## How infinite render loops are avoided

- `useWeather` lists only the selected `city` in its dependency array and sets state only after a request finishes, never synchronously inside the effect. The city objects come from a constant list, so their identity never changes between renders.
- Each request uses an `AbortController`, and the effect cleanup cancels an unfinished request when the city changes or the page unmounts.
- Unit conversion happens in the browser, so toggling Celsius/Fahrenheit does not trigger another API call.
- `useLocalStorage` reads storage once through lazy state initialisation and only writes when the value changes.

## Deployment note

When deploying to a static host, configure it to serve `index.html` for unknown paths so that refreshing `/about` or `/contact` does not return a 404.
