const BASE_URL =
  import.meta.env.VITE_WEATHER_API_URL || "https://api.open-meteo.com/v1/forecast";

// WMO weather interpretation codes used by Open-Meteo.
const WEATHER_CODES = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  71: "Slight snow",
  73: "Moderate snow",
  75: "Heavy snow",
  80: "Rain showers",
  81: "Heavy rain showers",
  82: "Violent rain showers",
  95: "Thunderstorm",
  96: "Thunderstorm with hail",
  99: "Severe thunderstorm with hail",
};

export function describeWeather(code) {
  return WEATHER_CODES[code] ?? "Unknown conditions";
}

export async function fetchWeather(city, signal) {
  const params = new URLSearchParams({
    latitude: city.lat,
    longitude: city.lon,
    current: "temperature_2m,relative_humidity_2m,weather_code",
    timezone: "auto",
  });

  const response = await fetch(`${BASE_URL}?${params.toString()}`, { signal });
  if (!response.ok) {
    throw new Error(`Weather service responded with status ${response.status}`);
  }

  const data = await response.json();
  const current = data.current;

  return {
    temperatureC: current.temperature_2m,
    humidity: current.relative_humidity_2m,
    conditions: describeWeather(current.weather_code),
    updatedAt: current.time,
  };
}
