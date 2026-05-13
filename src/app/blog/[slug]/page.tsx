import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { notFound } from "next/navigation";

const posts: Record<
  string,
  {
    title: string;
    description: string;
    date: string;
    readTime: string;
    tags: string[];
    content: string;
  }
> = {
  "building-scalable-react-apps": {
    title: "Building Scalable React Apps: Patterns I Actually Use in Production",
    description:
      "After shipping 20+ React projects, here are the architectural patterns and practices that have stood the test of scale.",
    date: "2025-04-10",
    readTime: "8 min read",
    tags: ["React", "Architecture"],
    content: `Coming soon. This post is being written — check back shortly.`,
  },
  "nextjs-performance-deep-dive": {
    title: "Next.js Performance: From 45 to 98 Lighthouse Score",
    description:
      "A practical walkthrough of every optimization technique I used to take a Next.js app from mediocre to exceptional performance.",
    date: "2025-03-22",
    readTime: "12 min read",
    tags: ["Next.js", "Performance"],
    content: `Coming soon. This post is being written — check back shortly.`,
  },
  "postgres-at-scale": {
    title: "PostgreSQL at Scale: Lessons from 1M+ Monthly Queries",
    description:
      "Index strategies, query optimization, and connection pooling patterns that kept our PostgreSQL database humming at production load.",
    date: "2025-02-14",
    readTime: "10 min read",
    tags: ["PostgreSQL", "Backend"],
    content: `Coming soon. This post is being written — check back shortly.`,
  },
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts[slug];

  if (!post) notFound();

  return (
    <div className="min-h-screen bg-[oklch(0.07_0_0)]">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <Link
          href="/blog"
          className="mb-12 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft size={14} />
          Back to blog
        </Link>

        <article className="flex flex-col gap-6">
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

          <h1 className="text-3xl font-bold leading-tight text-foreground md:text-4xl">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} />
              {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} />
              {post.readTime}
            </span>
          </div>

          <div className="mt-2 rounded-2xl border border-[oklch(1_0_0/6%)] bg-[oklch(1_0_0/2%)] p-8">
            <p className="text-muted-foreground">{post.content}</p>
          </div>
        </article>
      </div>
    </div>
  );
}
