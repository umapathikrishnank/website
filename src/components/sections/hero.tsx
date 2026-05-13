"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Mail, Download, ArrowRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import Link from "next/link";
import { profile } from "@/lib/data/profile";
import { GlowButton } from "@/components/ui/glow-button";
import { AnimatedText } from "@/components/ui/animated-text";
import { GridBackground } from "@/components/effects/grid-background";
import { ParticleCanvas } from "@/components/effects/particle-canvas";
import { TerminalWindow } from "@/components/sections/terminal-window";
import { useGSAPEntrance } from "@/components/effects/gsap-animations";

export function HeroSection() {
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAPEntrance(contentRef, ".hero-item", { stagger: 0.1, y: 28 });

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background */}
      <GridBackground />
      <ParticleCanvas />
      <div className="pointer-events-none absolute -left-[20%] top-[20%] h-[600px] w-[600px] rounded-full hero-blob-cyan blur-[120px]" />
      <div className="pointer-events-none absolute -right-[10%] top-[40%] h-[500px] w-[500px] rounded-full hero-blob-violet blur-[120px]" />

      <div className="container-max section-padding relative z-10 w-full pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left: Content */}
          <div ref={contentRef} className="flex flex-col gap-6">
            {/* Status badge */}
            <div className="hero-item opacity-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-[oklch(0.75_0.18_145/25%)] bg-[oklch(0.75_0.18_145/8%)] px-4 py-1.5 text-sm text-[oklch(0.75_0.18_145)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[oklch(0.75_0.18_145)] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[oklch(0.75_0.18_145)]" />
                </span>
                Open to opportunities
              </span>
            </div>

            {/* Headline */}
            <div className="hero-item opacity-0 flex flex-col gap-2">
              <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
                Hi, I&apos;m{" "}
                <span className="gradient-text">{profile.firstName}</span>
              </h1>
              <div className="h-10 text-2xl font-semibold text-muted-foreground md:text-3xl">
                <AnimatedText
                  texts={profile.subheadlines}
                  className="text-[oklch(0.71_0.18_195)]"
                />
              </div>
            </div>

            {/* Bio */}
            <p className="hero-item opacity-0 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {profile.bio}
            </p>

            {/* CTAs */}
            <div className="hero-item opacity-0 flex flex-wrap items-center gap-3">
              <GlowButton href="#projects" variant="cyan">
                View Projects
                <ArrowRight size={16} />
              </GlowButton>
              <GlowButton href={profile.resumeUrl} variant="outline" external download>
                <Download size={16} />
                Resume
              </GlowButton>
            </div>

            {/* Social links */}
            <div className="hero-item opacity-0 flex items-center gap-4 pt-1">
              {profile.socials.github && (
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  aria-label="GitHub"
                >
                  <GitHubIcon size={18} className="transition-transform group-hover:scale-110" />
                  <span className="hidden sm:block">GitHub</span>
                </a>
              )}
              {profile.socials.linkedin && (
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon size={18} className="transition-transform group-hover:scale-110" />
                  <span className="hidden sm:block">LinkedIn</span>
                </a>
              )}
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Email"
              >
                <Mail size={18} className="transition-transform group-hover:scale-110" />
                <span className="hidden sm:block">Email</span>
              </a>
            </div>
          </div>

          {/* Right: Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="hidden lg:flex lg:justify-end"
          >
            <TerminalWindow />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <Link
            href="#about"
            className="flex flex-col items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Scroll to about"
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="h-5 w-px bg-linear-to-b from-muted-foreground to-transparent"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
