"use client";

import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const resolved = stored ?? (prefersDark ? "dark" : "light");
    setIsDark(resolved === "dark");
  }, []);

  const toggle = () => {
    const html = document.documentElement;
    const next = !isDark;

    html.classList.add("theme-glitch");

    setTimeout(() => {
      if (next) {
        html.classList.remove("light");
        html.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        html.classList.remove("dark");
        html.classList.add("light");
        localStorage.setItem("theme", "light");
      }
      setIsDark(next);
    }, 150);

    setTimeout(() => {
      html.classList.remove("theme-glitch");
    }, 380);
  };

  if (!mounted) {
    return (
      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-muted-foreground" />
    );
  }

  return (
    <motion.button
      onClick={toggle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-[var(--border)] text-muted-foreground transition-colors hover:border-[oklch(0.71_0.18_195/30%)] hover:text-[oklch(0.71_0.18_195)]"
      aria-label="Toggle theme"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={isDark ? "moon" : "sun"}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {isDark ? <Moon size={15} /> : <Sun size={15} />}
        </motion.div>
      </AnimatePresence>
    </motion.button>
  );
}
