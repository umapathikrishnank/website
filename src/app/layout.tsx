import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { profile } from "@/lib/data/profile";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const siteUrl = "https://umapathik.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — Software Engineer`,
    template: `%s | ${profile.name}`,
  },
  description:
    "Full stack engineer with 4+ years shipping production systems end-to-end. Expert in React, Next.js, NestJS, GraphQL, and AWS. Zero post-launch payment failures across 6+ gateway integrations.",
  keywords: [
    "full stack engineer",
    "backend engineer",
    "frontend engineer",
    "react developer",
    "next.js developer",
    "nestjs developer",
    "node.js developer",
    "graphql",
    "typescript",
    "aws engineer",
    "payment integration developer",
    "umapathi krishnan",
    "umapathi k",
    "web developer chennai",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: `${profile.name} — Software Engineer`,
    description:
      "Full stack engineer with 4+ years shipping production systems end-to-end. React, Next.js, NestJS, GraphQL, AWS. 6+ payment gateway integrations.",
    siteName: profile.name,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${profile.name} — Software Engineer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Software Engineer`,
    description:
      "Full stack engineer with 4+ years shipping production systems end-to-end. React, Next.js, NestJS, GraphQL, AWS. 6+ payment gateway integrations.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  email: profile.email,
  jobTitle: profile.headline,
  description:
    "Full stack engineer with 4+ years shipping production systems end-to-end. React, Next.js, NestJS, GraphQL, AWS. 6+ payment gateway integrations.",
  sameAs: [profile.socials.github, profile.socials.linkedin].filter(Boolean),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${plusJakartaSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme')||'dark';document.documentElement.classList.add(t);}catch(e){document.documentElement.classList.add('dark');}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
