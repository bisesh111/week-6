import { useEffect, useState } from "react";

// Reads the saved value once (lazy initial state) and writes it back on every change.
export function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : defaultValue;
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be blocked (private mode); the app still works without it.
    }
  }, [key, value]);

  return [value, setValue];
}
