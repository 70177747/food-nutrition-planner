"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export type ThemeMode = "dark" | "light";

export function applyThemeMode(mode: ThemeMode) {
  document.documentElement.setAttribute("data-theme", mode);
  try {
    localStorage.setItem("nutrimate_theme", mode);
  } catch {
    // ignore
  }
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>("dark");

  useEffect(() => {
    try {
      const saved = (localStorage.getItem("nutrimate_theme") as ThemeMode) || "dark";
      setTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
    } catch {
      // ignore
    }
  }, []);

  function toggle() {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyThemeMode(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      title={theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme"}
      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700/40 bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-inherit transition hover:bg-white/20"
    >
      {theme === "dark" ? (
        <>
          <Sun className="h-3.5 w-3.5 text-amber-400" /> Light
        </>
      ) : (
        <>
          <Moon className="h-3.5 w-3.5 text-amber-700" /> Dark
        </>
      )}
    </button>
  );
}
