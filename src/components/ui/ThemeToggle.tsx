"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "../providers/ThemeProvider";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`group relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE6F9] bg-white text-[#142B59] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#285BC7]/50 hover:bg-[#EEF4FF] hover:text-[#285BC7] focus:outline-none focus:ring-2 focus:ring-[#285BC7]/40 dark:border-[#243B6B] dark:bg-[#101F3F] dark:text-[#9FC1FF] dark:hover:border-[#5B92FF] dark:hover:bg-[#182E5C] dark:hover:text-white ${className}`}
    >
      <Sun
        size={17}
        className="hidden transition-transform duration-300 group-hover:rotate-12 dark:block"
      />
      <Moon
        size={17}
        className="block transition-transform duration-300 group-hover:-rotate-12 dark:hidden"
      />
    </button>
  );
}
