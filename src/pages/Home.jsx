import { useState } from "react";
import CitySelect from "../components/CitySelect.jsx";
import UnitToggle from "../components/UnitToggle.jsx";
import WeatherCard from "../components/WeatherCard.jsx";
import { CITIES, DEFAULT_CITY_ID } from "../data/cities.js";
import { useWeather } from "../hooks/useWeather.js";

export default function Home() {
  const [cityId, setCityId] = useState(DEFAULT_CITY_ID);
  const city = CITIES.find((c) => c.id === cityId);
  const { weather, loading, error } = useWeather(city);

  return (
    <div>
      <h1>Weather Dashboard</h1>
      <div className="controls">
        <CitySelect value={cityId} onChange={setCityId} />
        <UnitToggle />
      </div>

      {loading && <p className="notice">Loading weather for {city.name}...</p>}
      {error && <p className="notice notice--error" role="alert">{error}</p>}
      {!loading && !error && weather && <WeatherCard city={city} weather={weather} />}

      <p className="attribution">
        <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">
          Weather data by Open-Meteo.com
        </a>
      </p>
    </div>
  );
}
