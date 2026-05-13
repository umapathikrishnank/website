import { ExternalLink, Award } from "lucide-react";
import { certifications } from "@/lib/data/certifications";
import { BentoCard } from "@/components/ui/bento-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScrollReveal } from "@/components/effects/scroll-reveal";

export function CertificationsSection() {
  return (
    <section id="certifications" className="section-padding relative">
      <div className="container-max">
        <ScrollReveal>
          <SectionHeading
            label="Certifications"
            title="Credentials & Achievements"
            description="Industry certifications that validate my technical expertise."
            align="center"
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, i) => (
            <ScrollReveal key={cert.id} delay={i * 0.1}>
              <BentoCard className="flex flex-col gap-4" gradient={i % 2 === 0 ? "cyan" : "violet"}>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[oklch(0.71_0.18_195/12%)] text-[oklch(0.71_0.18_195)]">
                  <Award size={20} />
                </div>
                <div className="flex flex-col gap-1 flex-1">
                  <h3 className="font-semibold text-foreground text-sm leading-snug">
                    {cert.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                  <p className="text-xs text-muted-foreground mt-1">{cert.date}</p>
                </div>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-[oklch(0.71_0.18_195)] hover:underline mt-auto"
                  >
                    <ExternalLink size={11} />
                    Verify credential
                  </a>
                )}
              </BentoCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
