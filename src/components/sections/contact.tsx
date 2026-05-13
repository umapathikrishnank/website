"use client";

import { useState } from "react";
import { Mail, Copy, Check, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { profile } from "@/lib/data/profile";
import { BentoCard } from "@/components/ui/bento-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { GlowButton } from "@/components/ui/glow-button";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,oklch(0.71_0.18_195/6%),transparent_60%)]" />
      <div className="container-max relative">
        <ScrollReveal>
          <SectionHeading
            label="Contact"
            title="Let's build something great"
            description="Open to full-time roles, freelance projects, and interesting conversations. I respond within 24 hours."
            align="center"
          />
        </ScrollReveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Left: Links + email */}
          <div className="flex flex-col gap-4">
            <ScrollReveal delay={0.1}>
              {/* Email copy card */}
              <button
                onClick={copyEmail}
                className="group w-full overflow-hidden rounded-2xl border border-border bg-card p-5 text-left transition-all duration-300 hover:border-[oklch(0.71_0.18_195/40%)] hover:bg-surface"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[oklch(0.71_0.18_195/10%)] text-[oklch(0.71_0.18_195)]">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Email</p>
                      <p className="font-mono text-sm text-foreground">{profile.email}</p>
                    </div>
                  </div>
                  <div className="text-muted-foreground transition-colors group-hover:text-[oklch(0.71_0.18_195)]">
                    {copied ? <Check size={16} className="text-[oklch(0.75_0.18_145)]" /> : <Copy size={16} />}
                  </div>
                </div>
                {copied && (
                  <p className="mt-2 text-xs text-[oklch(0.75_0.18_145)]">Copied to clipboard!</p>
                )}
              </button>
            </ScrollReveal>

            {/* Social links */}
            {profile.socials.github && (
              <ScrollReveal delay={0.15}>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:border-[oklch(0.71_0.18_195/40%)] hover:bg-surface"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[oklch(1_0_0/6%)] text-foreground">
                    <GitHubIcon size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">GitHub</p>
                    <p className="text-sm font-medium text-foreground">
                      {profile.socials.github.replace("https://github.com/", "@")}
                    </p>
                  </div>
                </a>
              </ScrollReveal>
            )}

            {profile.socials.linkedin && (
              <ScrollReveal delay={0.2}>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:border-[oklch(0.71_0.18_195/40%)] hover:bg-surface"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[oklch(0.48_0.17_250/15%)] text-[oklch(0.60_0.17_250)]">
                    <LinkedInIcon size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">LinkedIn</p>
                    <p className="text-sm font-medium text-foreground">
                      {profile.socials.linkedin.replace("https://linkedin.com/in/", "")}
                    </p>
                  </div>
                </a>
              </ScrollReveal>
            )}
          </div>

          {/* Right: Contact form */}
          <ScrollReveal delay={0.2}>
            <BentoCard className="flex flex-col gap-5" gradient="violet" hover={false}>
              <h3 className="font-semibold text-foreground">Send a message</h3>
              <form
                action="https://formsubmit.co/umapathikrishnank@gmail.com"
                method="POST"
                className="flex flex-col gap-4"
              >
                {/* FormSubmit config */}
                <input type="hidden" name="_subject" value="New message from portfolio" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs text-muted-foreground">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="rounded-lg border border-border bg-background/60 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-[oklch(0.71_0.18_195/60%)] focus:outline-none focus:ring-1 focus:ring-[oklch(0.71_0.18_195/25%)] transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs text-muted-foreground">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="your@email.com"
                      className="rounded-lg border border-border bg-background/60 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-[oklch(0.71_0.18_195/60%)] focus:outline-none focus:ring-1 focus:ring-[oklch(0.71_0.18_195/25%)] transition-colors"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-xs text-muted-foreground">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell me about the role, project, or just say hi..."
                    className="resize-none rounded-lg border border-border bg-background/60 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-[oklch(0.71_0.18_195/60%)] focus:outline-none focus:ring-1 focus:ring-[oklch(0.71_0.18_195/25%)] transition-colors"
                  />
                </div>
                <GlowButton type="submit" variant="cyan" className="w-full justify-center">
                  <Send size={15} />
                  Send Message
                </GlowButton>
              </form>
            </BentoCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
