import { useEffect, useMemo } from "react";
import { SettingsContext } from "./settingsContext.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

export function SettingsProvider({ children }) {
  const [unit, setUnit] = useLocalStorage("skycast-unit", "C");
  const [theme, setTheme] = useLocalStorage("skycast-theme", "light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const value = useMemo(
    () => ({
      unit,
      theme,
      toggleUnit: () => setUnit((u) => (u === "C" ? "F" : "C")),
      toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
    }),
    [unit, theme, setUnit, setTheme]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}
