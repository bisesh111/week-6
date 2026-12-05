import { useEffect, useState } from "react";
import { fetchWeather } from "../services/weatherApi.js";

export function useWeather(city) {
  // The latest result is stored together with the city it belongs to.
  // "Loading" is then derived while rendering, so the effect never has to
  // call setState synchronously.
  const [result, setResult] = useState({ cityId: null, weather: null, error: "" });

  useEffect(() => {
    // The dependency is the city object from a constant list, so the effect
    // only re-runs when the user picks a different city.
    const controller = new AbortController();

    fetchWeather(city, controller.signal)
      .then((weather) => setResult({ cityId: city.id, weather, error: "" }))
      .catch((err) => {
        if (err.name === "AbortError") return;
        setResult({
          cityId: city.id,
          weather: null,
          error: "Could not load the weather. Please try again.",
        });
      });

    return () => controller.abort();
  }, [city]);

  const loading = result.cityId !== city.id;
  return {
    weather: loading ? null : result.weather,
    loading,
    error: loading ? "" : result.error,
  };
}
