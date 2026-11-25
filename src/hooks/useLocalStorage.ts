import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const storedValue = localStorage.getItem(key);

      if (storedValue === null) {
        return initialValue;
      }
      const parsedValue: unknown = JSON.parse(storedValue);
      if (typeof parsedValue !== typeof initialValue) {
        console.warn(
          `Type mismatch for key "${key}". Expected ${typeof initialValue}, but got ${typeof parsedValue}. Using initial value.`,
        );
        return initialValue;
      }
      return parsedValue as T;
    } catch (error) {
      console.error(`Error parsing JSON for key "${key}":`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error saving to localStorage for key "${key}":`, error);
    }
  }, [key, value]);

  return [value, setValue] as const;
}
