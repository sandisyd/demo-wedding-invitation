"use client";

import { useTheme } from "@/lib/theme-context";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-1 rounded-full bg-card/80 p-1 shadow-lg backdrop-blur-md border border-border">
      {/* <button
        onClick={() => setTheme("modern")}
        className={`rounded-full px-4 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
          theme === "modern"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        Modern
      </button>
      <button
        onClick={() => setTheme("classic")}
        className={`rounded-full px-4 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
          theme === "classic"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        Classic
      </button> */}
    </div>
  );
}
