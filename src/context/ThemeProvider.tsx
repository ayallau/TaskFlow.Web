import { useEffect, type ReactNode } from "react";
import { ThemeContext, type Theme } from "./ThemeContext";
import { useLocalStorage } from "../hooks/useLocalStorage";

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useLocalStorage<Theme>("taskflow.theme", "light");

  function toggleTheme(): void {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  }

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>;
}
