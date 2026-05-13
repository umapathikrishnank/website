import { cn } from "@/lib/utils";

interface SkillBadgeProps {
  name: string;
  featured?: boolean;
  size?: "sm" | "md";
}

export function SkillBadge({ name, featured, size = "md" }: SkillBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-medium transition-colors",
        size === "sm"
          ? "px-2.5 py-0.5 text-xs"
          : "px-3 py-1 text-xs md:text-sm",
        featured
          ? "border border-[oklch(0.71_0.18_195/30%)] bg-[oklch(0.71_0.18_195/10%)] text-[oklch(0.71_0.18_195)]"
          : "border border-[oklch(1_0_0/8%)] bg-[oklch(1_0_0/4%)] text-muted-foreground hover:border-[oklch(0.71_0.18_195/20%)] hover:text-foreground"
      )}
    >
      {name}
    </span>
  );
}
