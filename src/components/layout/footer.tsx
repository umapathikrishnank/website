import Link from "next/link";
import { Mail, ArrowUp } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { profile } from "@/lib/data/profile";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[oklch(1_0_0/6%)] bg-[oklch(0.07_0_0)]">
      <div className="container-max section-padding">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5 font-bold text-foreground">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[oklch(0.71_0.18_195/15%)] text-sm text-[oklch(0.71_0.18_195)] ring-1 ring-[oklch(0.71_0.18_195/20%)]">
                {profile.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
              <span>{profile.name}</span>
            </div>
            <p className="max-w-xs text-sm text-muted-foreground">{profile.bio}</p>
            <div className="flex items-center gap-3 pt-1">
              {profile.socials.github && (
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                  aria-label="GitHub"
                >
                  <GitHubIcon size={18} />
                </a>
              )}
              {profile.socials.linkedin && (
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon size={18} />
                </a>
              )}
              <a
                href={`mailto:${profile.email}`}
                className="text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div className="flex flex-col gap-3">
            <span className="text-sm font-medium text-foreground">Navigation</span>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to top */}
          <div className="flex flex-col gap-3">
            <span className="text-sm font-medium text-foreground">Quick</span>
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  href={profile.resumeUrl}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  download
                >
                  Download Resume
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[oklch(1_0_0/6%)] pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {year} {profile.name}. Built with Next.js & Tailwind CSS.
          </p>
          <a
            href="#top"
            className="flex items-center gap-1.5 rounded-lg border border-[oklch(1_0_0/8%)] px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-[oklch(0.71_0.18_195/30%)] hover:text-foreground"
            aria-label="Back to top"
          >
            <ArrowUp size={12} />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
