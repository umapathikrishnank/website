"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface GlowButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "cyan" | "violet" | "outline";
  className?: string;
  external?: boolean;
  download?: boolean;
  type?: "button" | "submit" | "reset";
}

export function GlowButton({
  href,
  onClick,
  children,
  variant = "cyan",
  className,
  external,
  download,
  type = "button",
}: GlowButtonProps) {
  const base =
    "relative inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  const variants = {
    cyan: "bg-[oklch(0.71_0.18_195)] text-[oklch(0.07_0_0)] hover:brightness-110 hover:shadow-[0_0_20px_oklch(0.71_0.18_195/40%),0_0_40px_oklch(0.71_0.18_195/20%)]",
    violet:
      "bg-[oklch(0.63_0.22_278)] text-white hover:brightness-110 hover:shadow-[0_0_20px_oklch(0.63_0.22_278/40%),0_0_40px_oklch(0.63_0.22_278/20%)]",
    outline:
      "border border-border bg-transparent text-foreground hover:border-[oklch(0.71_0.18_195/50%)] hover:text-[oklch(0.71_0.18_195)] hover:bg-[oklch(0.71_0.18_195/6%)]",
  };

  const classes = cn(base, variants[variant], className);

  const motionProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.15 },
  };

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-flex">
        <Link
          href={href}
          className={classes}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          download={download}
        >
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button {...motionProps} type={type} onClick={onClick} className={classes}>
      {children}
    </motion.button>
  );
}
