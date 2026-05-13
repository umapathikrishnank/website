import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { profile } from "@/lib/data/profile";

export const metadata: Metadata = {
  title: "Blog",
  description: `Technical writing by ${profile.name} — deep dives into React, Next.js, Node.js, and software engineering.`,
};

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
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[oklch(0.07_0_0)]">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <Link
          href="/"
          className="mb-12 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft size={14} />
          Back home
        </Link>

        <div className="mb-12 flex flex-col gap-3">
          <h1 className="text-4xl font-bold text-foreground">Blog</h1>
          <p className="text-muted-foreground">
            Technical writing on React, Next.js, backend systems, and the craft of software engineering.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col gap-3 rounded-2xl border border-[oklch(1_0_0/6%)] bg-[oklch(1_0_0/2%)] p-6 transition-all duration-300 hover:border-[oklch(0.71_0.18_195/25%)] hover:bg-[oklch(1_0_0/4%)]"
            >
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
              <h2 className="text-lg font-bold text-foreground group-hover:text-[oklch(0.71_0.18_195)] transition-colors">
                {post.title}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{post.description}</p>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar size={11} />
                  {formatDate(post.date)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={11} />
                  {post.readTime}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
