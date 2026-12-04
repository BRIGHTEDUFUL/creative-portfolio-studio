import { createContext, useContext } from "react";

export type PortfolioTheme = "dark" | "light";
export const THEME_STORAGE_KEY = "bright-portfolio-theme";
export const DEFAULT_THEME: PortfolioTheme = "dark";

export function resolveTheme(value: string | null): PortfolioTheme {
  return value === "light" ? "light" : DEFAULT_THEME;
}

export function readSavedTheme(storage: Pick<Storage, "getItem">): PortfolioTheme {
  try {
    return resolveTheme(storage.getItem(THEME_STORAGE_KEY));
  } catch {
    return DEFAULT_THEME;
  }
}

export const THEME_BOOTSTRAP = `(() => {
  let theme = 'dark';
  try { if (localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)}) === 'light') theme = 'light'; } catch {}
  document.documentElement.classList.toggle('dark', theme === 'dark');
  document.documentElement.dataset.theme = theme;
})();`;

export const ThemeContext = createContext<{
  theme: PortfolioTheme;
  toggleTheme: () => void;
} | null>(null);

export function usePortfolioTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("Theme controls require the portfolio theme provider.");
  return context;
}
