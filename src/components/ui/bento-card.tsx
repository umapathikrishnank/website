"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: "cyan" | "violet" | "none";
}

export function BentoCard({
  children,
  className,
  hover = true,
  gradient = "none",
}: BentoCardProps) {
  const gradients = {
    cyan: "before:absolute before:inset-0 before:rounded-[inherit] before:bg-[radial-gradient(ellipse_at_top_left,oklch(0.71_0.18_195/8%),transparent_60%)] before:pointer-events-none",
    violet:
      "before:absolute before:inset-0 before:rounded-[inherit] before:bg-[radial-gradient(ellipse_at_top_right,oklch(0.63_0.22_278/8%),transparent_60%)] before:pointer-events-none",
    none: "",
  };

  return (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card p-6",
        "backdrop-blur-sm",
        gradients[gradient],
        hover &&
          "transition-all duration-300 hover:border-[oklch(0.71_0.18_195/30%)] hover:shadow-[0_0_30px_oklch(0.71_0.18_195/8%)]",
        className
      )}
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
    >
      {children}
    </motion.div>
  );
}
