"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Accessible theme toggle (light/dark).
 *
 * Notes:
 * - We wait until mounted to avoid hydration mismatch when `theme === "system"`.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const current = mounted ? resolvedTheme ?? theme : "light";
  const isDark = current === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "inline-flex items-center justify-center rounded-full border border-black/10 bg-white/70 px-4 py-2 shadow-sm backdrop-blur",
        "transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2",
        "dark:border-white/15 dark:bg-zinc-900/70",
        className
      )}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {isDark ? (
        <Sun className="h-5 w-5 text-yellow-400" aria-hidden="true" />
      ) : (
        <Moon className="h-5 w-5 text-gray-700" aria-hidden="true" />
      )}
    </button>
  );
}
