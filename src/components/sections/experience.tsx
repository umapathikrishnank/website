"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar, ExternalLink } from "lucide-react";
import { experiences } from "@/lib/data/experience";
import { SkillBadge } from "@/components/ui/skill-badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScrollReveal } from "@/components/effects/scroll-reveal";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="container-max">
        <ScrollReveal>
          <SectionHeading
            label="Experience"
            title="Where I've built things"
            description="Roles that shaped how I think about software and teams."
            align="center"
          />
        </ScrollReveal>

        <div className="relative mt-16">
          {/* Timeline line */}
          <div className="absolute left-5 top-6 hidden h-full w-px bg-gradient-to-b from-[oklch(0.71_0.18_195/40%)] via-[oklch(0.71_0.18_195/10%)] to-transparent md:block" />

          <div className="flex flex-col gap-8">
            {experiences.map((exp, i) => (
              <ScrollReveal key={exp.id} delay={i * 0.1}>
                <div className="group relative flex gap-6 md:pl-14">
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-6 hidden md:flex">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-all duration-300 group-hover:border-[oklch(0.71_0.18_195/50%)] group-hover:bg-[oklch(0.71_0.18_195/10%)] group-hover:text-[oklch(0.71_0.18_195)] ${
                        exp.current
                          ? "border-[oklch(0.71_0.18_195/40%)] bg-[oklch(0.71_0.18_195/10%)] text-[oklch(0.71_0.18_195)]"
                          : "border-[oklch(1_0_0/10%)] bg-surface text-muted-foreground"
                      }`}
                    >
                      {exp.company.slice(0, 2).toUpperCase()}
                    </div>
                  </div>

                  {/* Card */}
                  <div className="flex-1 overflow-hidden rounded-2xl border border-[oklch(1_0_0/8%)] bg-[oklch(1_0_0/2%)] p-6 transition-all duration-300 group-hover:border-[oklch(0.71_0.18_195/20%)] group-hover:bg-[oklch(1_0_0/4%)] group-hover:shadow-[0_0_30px_oklch(0.71_0.18_195/6%)]">
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-foreground">{exp.role}</h3>
                          {exp.current && (
                            <span className="rounded-full bg-[oklch(0.75_0.18_145/12%)] px-2 py-0.5 text-xs text-[oklch(0.75_0.18_145)] border border-[oklch(0.75_0.18_145/20%)]">
                              Current
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5">
                          {exp.companyUrl ? (
                            <a
                              href={exp.companyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 font-medium text-[oklch(0.71_0.18_195)] hover:underline"
                            >
                              {exp.company}
                              <ExternalLink size={12} />
                            </a>
                          ) : (
                            <span className="font-medium text-[oklch(0.71_0.18_195)]">
                              {exp.company}
                            </span>
                          )}
                          <span className="text-muted-foreground">·</span>
                          <span className="text-sm text-muted-foreground">{exp.type}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <Calendar size={13} />
                          <span>
                            {exp.startDate} — {exp.endDate}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin size={13} />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Bullets */}
                    <ul className="mt-4 flex flex-col gap-2">
                      {exp.bullets.map((bullet, bi) => (
                        <li key={bi} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[oklch(0.71_0.18_195/60%)]" />
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    {/* Tech */}
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-[oklch(1_0_0/6%)] pt-4">
                      {exp.tech.map((t) => (
                        <SkillBadge key={t} name={t} size="sm" />
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
