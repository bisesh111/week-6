import { useSettings } from "../hooks/useSettings.js";

const toFahrenheit = (celsius) => (celsius * 9) / 5 + 32;

export default function WeatherCard({ city, weather }) {
  const { unit } = useSettings();
  const temperature = unit === "C" ? weather.temperatureC : toFahrenheit(weather.temperatureC);

  return (
    <section className="card" aria-live="polite">
      <h2>{city.name}</h2>
      <p className="card__country">{city.country}</p>
      <p className="card__temp">
        {Math.round(temperature)}°{unit}
      </p>
      <dl className="card__stats">
        <div>
          <dt>Conditions</dt>
          <dd>{weather.conditions}</dd>
        </div>
        <div>
          <dt>Humidity</dt>
          <dd>{weather.humidity}%</dd>
        </div>
      </dl>
    </section>
  );
}
