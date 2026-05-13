import Link from "next/link";
import { ArrowRight, Calendar, Clock, Tag } from "lucide-react";
import { BentoCard } from "@/components/ui/bento-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScrollReveal } from "@/components/effects/scroll-reveal";

const posts = [
  {
    slug: "building-scalable-react-apps",
    title: "Building Scalable React Apps: Patterns I Actually Use in Production",
    description:
      "After shipping 20+ React projects, here are the architectural patterns and practices that have stood the test of scale.",
    date: "2025-04-10",
    tags: ["React", "Architecture"],
    readTime: "8 min read",
  },
  {
    slug: "nextjs-performance-deep-dive",
    title: "Next.js Performance: From 45 to 98 Lighthouse Score",
    description:
      "A practical walkthrough of every optimization technique I used to take a Next.js app from mediocre to exceptional performance.",
    date: "2025-03-22",
    tags: ["Next.js", "Performance"],
    readTime: "12 min read",
  },
  {
    slug: "postgres-at-scale",
    title: "PostgreSQL at Scale: Lessons from 1M+ Monthly Queries",
    description:
      "Index strategies, query optimization, and connection pooling patterns that kept our PostgreSQL database humming at production load.",
    date: "2025-02-14",
    tags: ["PostgreSQL", "Backend"],
    readTime: "10 min read",
  },
];

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function BlogPreviewSection() {
  return (
    <section id="blog" className="section-padding relative bg-section-alt">
      <div className="container-max">
        <ScrollReveal>
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              label="Blog"
              title="Writing & Thoughts"
              description="Deep dives into engineering, architecture, and the craft of building software."
              align="left"
            />
            <Link
              href="/blog"
              className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-[oklch(0.71_0.18_195)] hover:underline"
            >
              View all posts
              <ArrowRight size={14} />
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.map((post, i) => (
            <ScrollReveal key={post.slug} delay={i * 0.1}>
              <Link href={`/blog/${post.slug}`} className="block h-full">
                <BentoCard className="flex h-full flex-col gap-4 transition-all">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[oklch(0.71_0.18_195/20%)] bg-[oklch(0.71_0.18_195/8%)] px-2.5 py-0.5 text-xs text-[oklch(0.71_0.18_195)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 className="font-bold text-foreground leading-snug group-hover:text-[oklch(0.71_0.18_195)] transition-colors">
                    {post.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1 line-clamp-3">
                    {post.description}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-3 text-xs text-muted-foreground border-t border-[oklch(1_0_0/6%)] pt-3 mt-auto">
                    <span className="flex items-center gap-1">
                      <Calendar size={11} />
                      {formatDate(post.date)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} />
                      {post.readTime}
                    </span>
                  </div>
                </BentoCard>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
