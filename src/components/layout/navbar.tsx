"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Command } from "lucide-react";
import { profile } from "@/lib/data/profile";
import { GlowButton } from "@/components/ui/glow-button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

interface NavbarProps {
  onCommandPalette?: () => void;
}

export function Navbar({ onCommandPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-[var(--border)] bg-[var(--navbar-bg)] backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav className="container-max flex h-16 items-center justify-between px-6 md:px-12 lg:px-24">
        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-bold text-foreground transition-opacity hover:opacity-80"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[oklch(0.71_0.18_195/15%)] text-sm text-[oklch(0.71_0.18_195)] ring-1 ring-[oklch(0.71_0.18_195/20%)]">
            {initials}
          </span>
          <span className="hidden sm:block">{profile.firstName}</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-[var(--border)] hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={onCommandPalette}
            className="hidden items-center gap-1.5 rounded-lg border border-[var(--border)] bg-transparent px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-[oklch(0.71_0.18_195/30%)] hover:text-foreground md:flex"
            aria-label="Open command palette"
          >
            <Command size={12} />
            <span>K</span>
          </button>
          <div className="hidden md:block">
            <GlowButton href="#contact" variant="cyan">
              Hire Me
            </GlowButton>
          </div>
          <button
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-muted-foreground transition-colors hover:text-foreground md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-[var(--border)] bg-[var(--navbar-mobile-bg)] backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-[var(--border)] hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 border-t border-[var(--border)] pt-2">
                <GlowButton href="#contact" variant="cyan" className="w-full justify-center">
                  Hire Me
                </GlowButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
