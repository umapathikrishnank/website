"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/social-icons";
import { projects } from "@/lib/data/projects";
import { SkillBadge } from "@/components/ui/skill-badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import type { Project } from "@/lib/types";

const CARD_WIDTH = 380;
const GAP = 24;
const AUTO_SCROLL_INTERVAL = 3500;

const categoryColors: Record<string, string> = {
  "Full Stack": "oklch(0.71_0.18_195)",
  "Frontend": "oklch(0.75_0.18_280)",
  "Backend": "oklch(0.75_0.18_145)",
  "AI/ML": "oklch(0.78_0.18_50)",
  "Open Source": "oklch(0.75_0.15_340)",
};

export function ProjectsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const total = projects.length;

  const scrollTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(index, total - 1));
    track.scrollTo({ left: clamped * (CARD_WIDTH + GAP), behavior: "smooth" });
    setActiveIndex(clamped);
  }, [total]);

  const next = useCallback(() => scrollTo((activeIndex + 1) % total), [activeIndex, scrollTo, total]);
  const prev = useCallback(() => scrollTo((activeIndex - 1 + total) % total), [activeIndex, scrollTo, total]);

  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setTimeout(next, AUTO_SCROLL_INTERVAL);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [isPaused, next]);

  const pause = () => {
    setIsPaused(true);
    if (timerRef.current) clearTimeout(timerRef.current);
  };
  const resume = () => setIsPaused(false);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const idx = Math.round(track.scrollLeft / (CARD_WIDTH + GAP));
    setActiveIndex(idx);
  };

  return (
    <section id="projects" className="section-padding relative bg-section-alt">
      <div className="container-max">
        <ScrollReveal>
          <SectionHeading
            label="Projects"
            title="Things I've built"
            description="Selected work across full stack, frontend, and backend — from enterprise platforms to internal tools."
            align="center"
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="relative mt-12">
            {/* Navigation arrows */}
            <button
              onClick={() => { pause(); prev(); }}
              onMouseLeave={resume}
              aria-label="Previous project"
              className="absolute left-0 top-1/2 z-10 -translate-y-1/2 -translate-x-4 hidden md:flex items-center justify-center w-10 h-10 rounded-full border border-[oklch(1_0_0/12%)] bg-btn-surface text-muted-foreground backdrop-blur-sm transition-all hover:border-[oklch(0.71_0.18_195/40%)] hover:text-foreground"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => { pause(); next(); }}
              onMouseLeave={resume}
              aria-label="Next project"
              className="absolute right-0 top-1/2 z-10 -translate-y-1/2 translate-x-4 hidden md:flex items-center justify-center w-10 h-10 rounded-full border border-[oklch(1_0_0/12%)] bg-btn-surface text-muted-foreground backdrop-blur-sm transition-all hover:border-[oklch(0.71_0.18_195/40%)] hover:text-foreground"
            >
              <ChevronRight size={18} />
            </button>

            {/* Track */}
            <div
              ref={trackRef}
              onScroll={onScroll}
              onMouseEnter={pause}
              onMouseLeave={resume}
              onTouchStart={pause}
              onTouchEnd={resume}
              className="flex gap-6 overflow-x-auto scroll-smooth py-6 px-1 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              style={{ scrollSnapType: "x mandatory" }}
            >
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="shrink-0 snap-start"
                  style={{ width: CARD_WIDTH }}
                >
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>

            {/* Dot indicators */}
            <div className="mt-6 flex justify-center gap-2">
              {projects.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { pause(); scrollTo(i); }}
                  onMouseLeave={resume}
                  aria-label={`Go to project ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? "w-6 bg-[oklch(0.71_0.18_195)]"
                      : "w-1.5 bg-[oklch(1_0_0/15%)] hover:bg-[oklch(1_0_0/30%)]"
                  }`}
                />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const color = categoryColors[project.category] ?? "oklch(0.71_0.18_195)";

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[oklch(1_0_0/8%)] bg-[oklch(1_0_0/2%)] p-6 transition-all duration-300 hover:border-[oklch(0.71_0.18_195/20%)] hover:shadow-[0_0_30px_oklch(0.71_0.18_195/8%)]"
      style={{ minHeight: 340 }}
    >
      <div className="absolute inset-0 pointer-events-none rounded-2xl bg-[radial-gradient(ellipse_at_top_right,oklch(0.71_0.18_195/4%),transparent_65%)]" />

      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-bold text-foreground leading-snug">{project.title}</h3>
        <span
          className="shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium"
          style={{
            borderColor: `${color.replace(")", "/25%)")}`,
            color: color,
            background: `${color.replace(")", "/10%)")}`,
          }}
        >
          {project.category}
        </span>
      </div>

      <p className="text-sm font-medium text-muted-foreground leading-snug mb-3">
        {project.tagline}
      </p>

      <p className="text-sm text-muted-foreground leading-relaxed flex-1 line-clamp-4">
        {project.description}
      </p>

      {/* Impact */}
      <div className="mt-4 rounded-xl border border-[oklch(0.75_0.18_145/15%)] bg-[oklch(0.75_0.18_145/6%)] px-3 py-2.5">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[oklch(0.75_0.18_145)]">Impact</span>
        <p className="mt-0.5 text-xs text-foreground/80 leading-relaxed line-clamp-3">{project.impact}</p>
      </div>

      {/* Tech */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.slice(0, 5).map((t) => (
          <SkillBadge key={t} name={t} size="sm" />
        ))}
        {project.tech.length > 5 && (
          <span className="px-2 py-0.5 text-xs text-muted-foreground">+{project.tech.length - 5}</span>
        )}
      </div>

      {/* Links */}
      {(project.github || project.demo) && (
        <div className="mt-4 flex items-center gap-3 border-t border-[oklch(1_0_0/6%)] pt-4">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <GitHubIcon size={13} />
              Code
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-[oklch(0.71_0.18_195)] hover:underline"
            >
              <ExternalLink size={13} />
              Demo
            </a>
          )}
        </div>
      )}
    </motion.div>
  );
}
