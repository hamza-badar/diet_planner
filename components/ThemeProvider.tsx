"use client";

import { useEffect } from "react";
import { applyTheme, getStoredTheme } from "@/lib/theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Apply stored theme or system preference
    const storedTheme = getStoredTheme();
    applyTheme(storedTheme);

    // Listen for system theme changes only if user prefers system
    const darkModeMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    
    const updateSystemTheme = () => {
      const currentTheme = getStoredTheme();
      if (currentTheme === "system") {
        applyTheme("system");
      }
    };

    darkModeMediaQuery.addEventListener("change", updateSystemTheme);

    return () => {
      darkModeMediaQuery.removeEventListener("change", updateSystemTheme);
    };
  }, []);

  return <>{children}</>;
}

