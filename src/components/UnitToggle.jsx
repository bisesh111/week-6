import { useSettings } from "../hooks/useSettings.js";

export default function UnitToggle() {
  const { unit, toggleUnit } = useSettings();

  return (
    <button
      type="button"
      className="btn"
      onClick={toggleUnit}
      aria-label={`Switch temperature unit. Currently ${unit === "C" ? "Celsius" : "Fahrenheit"}`}
    >
      Show in °{unit === "C" ? "F" : "C"}
    </button>
  );
}
