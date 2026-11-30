import { useEffect, useState } from "react";

/**
 * Works like useState, but also saves the value in the browser's localStorage,
 * so data survives a page refresh.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage full or disabled - ignore
    }
  }, [key, value]);

  return [value, setValue];
}
