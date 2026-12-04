import { describe, expect, it } from "vitest";
import { DEFAULT_THEME, readSavedTheme, resolveTheme, THEME_BOOTSTRAP, THEME_STORAGE_KEY } from "@/lib/theme";

describe("Portfolio theme preference", () => {
  it("keeps the established dark presentation for a first visit", () => {
    expect(resolveTheme(null)).toBe("dark");
    expect(DEFAULT_THEME).toBe("dark");
  });
  it("restores an explicitly saved light preference", () => {
    const storage = { getItem: (key: string) => key === THEME_STORAGE_KEY ? "light" : null };
    expect(readSavedTheme(storage)).toBe("light");
  });
  it("does not accept unsupported stored themes", () => {
    expect(resolveTheme("system")).toBe("dark");
    expect(resolveTheme("broken")).toBe("dark");
  });
  it("falls back safely when storage access is blocked", () => {
    expect(readSavedTheme({ getItem: () => { throw new Error("Blocked"); } })).toBe("dark");
  });
  it("applies a saved light preference before hydration", () => {
    document.documentElement.classList.add("dark");
    const bootstrap = new Function("document", "localStorage", THEME_BOOTSTRAP);
    bootstrap(document, { getItem: () => "light" });
    expect(document.documentElement.dataset['theme']).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });
  it("keeps pre-paint initialization working with blocked storage", () => {
    const bootstrap = new Function("document", "localStorage", THEME_BOOTSTRAP);
    bootstrap(document, { getItem: () => { throw new Error("Blocked"); } });
    expect(document.documentElement.dataset['theme']).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });
});
