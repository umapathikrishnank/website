"use client";

import { skillCategories } from "@/lib/data/skills";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { cn } from "@/lib/utils";

// ── Radar config ─────────────────────────────────────────────────
const RADAR_AXES = [
  { label: "Frontend",    value: 92, angle: 0   },
  { label: "Backend",     value: 88, angle: 60  },
  { label: "Cloud / AWS", value: 80, angle: 120 },
  { label: "Payments",    value: 90, angle: 180 },
  { label: "Databases",   value: 82, angle: 240 },
  { label: "Mobile & AI", value: 72, angle: 300 },
];

const C = "rgba(56,206,224,1)";   // cyan
const V = "rgba(156,100,240,1)";  // violet

function pt(cx: number, cy: number, r: number, deg: number) {
  const a = ((deg - 90) * Math.PI) / 180;
  return { x: +(cx + r * Math.cos(a)).toFixed(2), y: +(cy + r * Math.sin(a)).toFixed(2) };
}

function poly(points: { x: number; y: number }[]) {
  return points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ") + "Z";
}

function RadarChart() {
  const cx = 150, cy = 150, R = 100;

  return (
    <svg viewBox="0 0 300 300" className="w-full max-w-[300px]">
      <defs>
        <linearGradient id="rfill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor={C} stopOpacity="0.30" />
          <stop offset="100%" stopColor={V} stopOpacity="0.18" />
        </linearGradient>
        <filter id="hglow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Concentric grid rings */}
      {[0.25, 0.5, 0.75, 1.0].map((pct, i) => (
        <path key={i}
          d={poly(RADAR_AXES.map(a => pt(cx, cy, R * pct, a.angle)))}
          fill="none"
          stroke={C}
          strokeOpacity={pct === 1 ? 0.3 : 0.1}
          strokeWidth={pct === 1 ? 1.5 : 1}
          strokeDasharray={pct === 1 ? undefined : "3 3"}
        />
      ))}

      {/* Axis spokes */}
      {RADAR_AXES.map((a, i) => {
        const end = pt(cx, cy, R, a.angle);
        return <line key={i} x1={cx} y1={cy} x2={end.x} y2={end.y}
          stroke={C} strokeOpacity="0.15" strokeWidth="1" />;
      })}

      {/* Center dot */}
      <circle cx={cx} cy={cy} r="3" fill={C} fillOpacity="0.4" />

      {/* Data fill */}
      <path
        d={poly(RADAR_AXES.map(a => pt(cx, cy, R * (a.value / 100), a.angle)))}
        fill="url(#rfill)"
        filter="url(#hglow)"
      />

      {/* Data outline */}
      <path
        d={poly(RADAR_AXES.map(a => pt(cx, cy, R * (a.value / 100), a.angle)))}
        fill="none" stroke={C} strokeWidth="1.5"
        filter="url(#hglow)"
      />

      {/* Data points */}
      {RADAR_AXES.map((a, i) => {
        const p = pt(cx, cy, R * (a.value / 100), a.angle);
        return (
          <g key={i} filter="url(#hglow)">
            <circle cx={p.x} cy={p.y} r="4.5" fill={C} fillOpacity="0.15" />
            <circle cx={p.x} cy={p.y} r="2.5" fill={C} />
          </g>
        );
      })}

      {/* Axis labels */}
      {RADAR_AXES.map((a, i) => {
        const lR = R + 24;
        const p = pt(cx, cy, lR, a.angle);
        const anchor =
          a.angle === 0 || a.angle === 180 ? "middle"
          : a.angle < 180 ? "start"
          : "end";
        const base =
          a.angle === 0 ? "auto"
          : a.angle === 180 ? "hanging"
          : "middle";
        return (
          <text key={i} x={p.x} y={p.y}
            textAnchor={anchor} dominantBaseline={base}
            fontSize="10" fontWeight="700"
            fill="currentColor"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {a.label}
          </text>
        );
      })}
    </svg>
  );
}

// ── Hexagon skill cell ───────────────────────────────────────────
const HEX_W = 76;
const HEX_H = 86;
const HEX_GAP = 4;
const HEX_OVERLAP = 22; // H / 4 for pointy-top honeycomb

function HexCell({ name, featured }: { name: string; featured?: boolean }) {
  return (
    <div
      style={{
        width: HEX_W,
        height: HEX_H,
        clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
        flexShrink: 0,
      }}
      className={cn(
        "flex items-center justify-center text-center",
        "cursor-default select-none transition-all duration-200",
        featured
          ? "bg-[rgba(56,206,224,0.14)] hover:bg-[rgba(56,206,224,0.22)]"
          : "bg-card hover:bg-[rgba(56,206,224,0.07)]"
      )}
    >
      <span
        className={cn(
          "block px-2 text-[9px] font-semibold leading-snug",
          featured
            ? "text-[oklch(0.71_0.18_195)]"
            : "text-muted-foreground"
        )}
        style={featured ? { textShadow: `0 0 8px rgba(56,206,224,0.5)` } : undefined}
      >
        {name}
      </span>
    </div>
  );
}

// ── Skills section ───────────────────────────────────────────────
const ROW_SIZE = 5;

export function SkillsSection() {
  const allSkills = skillCategories.flatMap(cat =>
    cat.skills.map(s => ({ ...s, category: cat.name }))
  );

  const rows: Array<typeof allSkills> = [];
  for (let i = 0; i < allSkills.length; i += ROW_SIZE) {
    rows.push(allSkills.slice(i, i + ROW_SIZE));
  }

  return (
    <section id="skills" className="section-padding relative overflow-hidden bg-surface">
      <div className="container-max">
        <ScrollReveal>
          <SectionHeading
            label="Tech Stack"
            title="Skills & Strengths"
            description="Full-stack capabilities across every layer — from pixel-perfect UI to event-driven infrastructure."
            align="center"
          />
        </ScrollReveal>

        <div className="mt-14 flex flex-col items-center gap-14 lg:flex-row lg:items-start lg:justify-center lg:gap-20">

          {/* ── Radar chart + legend ─────────────────────── */}
          <ScrollReveal delay={0.1}>
            <div className="flex w-full flex-col items-center gap-6 lg:w-72 lg:shrink-0">
              <div className="relative w-full">
                {/* Corner scan-line decoration */}
                <div className="pointer-events-none absolute left-0 top-0 h-6 w-6 border-l border-t border-[oklch(0.71_0.18_195/40%)]" />
                <div className="pointer-events-none absolute right-0 top-0 h-6 w-6 border-r border-t border-[oklch(0.71_0.18_195/40%)]" />
                <div className="pointer-events-none absolute bottom-0 left-0 h-6 w-6 border-b border-l border-[oklch(0.71_0.18_195/40%)]" />
                <div className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 border-b border-r border-[oklch(0.71_0.18_195/40%)]" />
                <RadarChart />
              </div>

              {/* Legend */}
              <div className="w-full space-y-2">
                {RADAR_AXES.map(a => (
                  <div key={a.label} className="flex items-center gap-3">
                    <div className="h-1.5 w-full max-w-[160px] overflow-hidden rounded-full bg-[oklch(0.71_0.18_195/12%)]">
                      <div
                        className="h-full rounded-full bg-[oklch(0.71_0.18_195)] transition-all duration-1000"
                        style={{ width: `${a.value}%` }}
                      />
                    </div>
                    <span className="min-w-[3ch] font-mono text-xs font-semibold text-[oklch(0.71_0.18_195)]">
                      {a.value}%
                    </span>
                    <span className="text-xs text-muted-foreground">{a.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* ── Honeycomb skill grid ─────────────────────── */}
          <ScrollReveal delay={0.15}>
            <div className="flex flex-col" style={{ alignItems: "flex-start" }}>
              {rows.map((row, rowIdx) => (
                <div
                  key={rowIdx}
                  className="flex"
                  style={{
                    gap: `${HEX_GAP}px`,
                    marginTop: rowIdx > 0 ? `-${HEX_OVERLAP}px` : "0",
                    marginLeft: rowIdx % 2 === 1 ? `${(HEX_W + HEX_GAP) / 2}px` : "0",
                  }}
                >
                  {row.map(skill => (
                    <HexCell key={skill.name} name={skill.name} featured={skill.featured} />
                  ))}
                </div>
              ))}
            </div>

            {/* Category legend */}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {skillCategories.map(cat => (
                <div key={cat.name} className="flex items-center gap-1.5">
                  <span className="text-xs text-muted-foreground">{cat.name}</span>
                </div>
              ))}
              <div className="flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded-sm bg-[rgba(56,206,224,0.14)]" />
                <span className="text-xs text-muted-foreground">Core strength</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
