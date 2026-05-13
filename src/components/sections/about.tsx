"use client";

import { useRef } from "react";
import { Layers, Zap, Users, GitBranch } from "lucide-react";
import { profile } from "@/lib/data/profile";
import { BentoCard } from "@/components/ui/bento-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { useGSAPCountUp } from "@/components/effects/gsap-animations";

const iconMap: Record<string, React.ElementType> = {
  Layers,
  Zap,
  Users,
  GitBranch,
};

const START_DATE = new Date("2022-06-01");

function getDynamicYears() {
  return Math.round(
    (Date.now() - START_DATE.getTime()) / (1000 * 60 * 60 * 24 * 365.25)
  );
}

const stats = [
  { label: "Years Experience", value: () => getDynamicYears() + "+" },
  { label: "Projects Shipped", value: () => profile.stats.projectsShipped + "+" },
  { label: "Payment Integrations", value: () => profile.stats.integrationsShipped + "+" },
  { label: "Companies Impacted", value: () => profile.stats.companiesImpacted + "+" },
];

export function AboutSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  useGSAPCountUp(statsRef, ".stat-value");

  return (
    <section id="about" className="section-padding relative">
      <div className="container-max">
        <ScrollReveal>
          <SectionHeading
            label="About Me"
            title="Engineer at heart, builder by trade"
            description="A little more about who I am and how I work."
            align="center"
          />
        </ScrollReveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {/* Story */}
          <div className="flex flex-col gap-6">
            <ScrollReveal delay={0.1}>
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                {profile.aboutStory}
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {profile.aboutStrengths.map((strength, i) => {
                const Icon = iconMap[strength.icon] || Layers;
                return (
                  <ScrollReveal key={strength.title} delay={0.1 + i * 0.1}>
                    <BentoCard className="flex flex-col gap-3" gradient={i % 2 === 0 ? "cyan" : "violet"}>
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[oklch(0.71_0.18_195/12%)] text-[oklch(0.71_0.18_195)]">
                        <Icon size={18} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{strength.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{strength.description}</p>
                      </div>
                    </BentoCard>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-col gap-4">
            <ScrollReveal delay={0.2}>
              <BentoCard className="grid grid-cols-2 gap-6 p-8" gradient="cyan" hover={false}>
                <div ref={statsRef} className="contents">
                  {stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col gap-1">
                      <span className="stat-value text-4xl font-bold gradient-text">{stat.value()}</span>
                      <span className="text-sm text-muted-foreground">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </BentoCard>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <BentoCard className="flex flex-col gap-4" gradient="violet">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Currently focused on
                </h3>
                <ul className="flex flex-col gap-2">
                  {[
                    "Building scalable full-stack products",
                    "Distributed systems & cloud architecture",
                    "AI-powered developer tooling",
                    "Open source contributions",
                  ].map((focus) => (
                    <li key={focus} className="flex items-center gap-2 text-sm text-foreground">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[oklch(0.71_0.18_195)]" />
                      {focus}
                    </li>
                  ))}
                </ul>
              </BentoCard>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

