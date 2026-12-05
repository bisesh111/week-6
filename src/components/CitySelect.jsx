import { CITIES } from "../data/cities.js";

export default function CitySelect({ value, onChange }) {
  return (
    <div className="field">
      <label htmlFor="city-select">Choose a city</label>
      <select id="city-select" value={value} onChange={(e) => onChange(e.target.value)}>
        {CITIES.map((city) => (
          <option key={city.id} value={city.id}>
            {city.name}, {city.country}
          </option>
        ))}
      </select>
    </div>
  );
}
