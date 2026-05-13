import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    id: "neonpixel-ctv",
    title: "NeonPixel — CTV Marketing Platform",
    tagline: "Turned CTV from brand awareness into a measurable performance channel",
    description:
      "Full stack platform for a Connected TV performance marketing product. Built NestJS backend services and React frontend components enabling advertisers to track ROI, compare campaigns side-by-side, and publish release notes — all in one platform.",
    impact:
      "Built end-to-end: event-driven AWS architecture (EventBridge + SQS), compare-analytics feature matching Google Analytics depth, and an in-platform blog editor that removed CMS dependency entirely.",
    tech: ["NestJS", "React", "TypeScript", "AWS Lambda", "EventBridge", "SQS", "App Runner", "CloudWatch", "Secrets Manager"],
    category: "Full Stack",
    featured: true,
  },
  {
    id: "leslies-portal",
    title: "Leslie's Pool — Water Test Portal",
    tagline: "Legacy-to-React migration: 60% faster builds, 20+ component library",
    description:
      "Migrated a legacy water testing portal to a modern React + Vite + TypeScript stack. Built a 20+ component ShadCN + Tailwind design library, delivered calendar view, interactive charts, and optimised PDF rendering — all adopted across all device sizes.",
    impact:
      "~60% reduction in build time. Design review rounds cut from 3 to 1 per feature. UI inconsistency bug reports dropped to zero after component library adoption.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "ShadCN"],
    category: "Frontend",
    featured: true,
  },
  {
    id: "rivoli-luxury-retail",
    title: "Rivoli Digital — Luxury Retail Platform",
    tagline: "Multi-country luxury retail with Redis caching and BNPL integrations",
    description:
      "Full stack ownership of a multi-country luxury retail platform. Shipped simultaneous frontend (Nuxt.js) and backend (NestJS) features, integrated Tabby + Tamara BNPL payment options, added Redis caching on high-traffic routes, and led the Arabic RTL regional launch.",
    impact:
      "Zero post-launch payment incidents on BNPL integrations. Resolved 15+ RTL layout bugs to unlock the full Arabic market launch. Measurably reduced DB query load via Redis caching on product and payment API routes.",
    tech: ["Nuxt.js", "Vue.js", "NestJS", "Node.js", "Redis", "TypeScript", "Tabby", "Tamara"],
    category: "Full Stack",
    featured: true,
  },
  {
    id: "reebok-checkout",
    title: "Reebok — Payment & Checkout",
    tagline: "4 payment gateways + fraud detection, zero production incidents",
    description:
      "Built the order cancellation flow end-to-end (GraphQL API + Next.js UI) and integrated Braintree, PayPal, Klarna, Apple Pay, and Forter fraud detection into a cohesive checkout experience for a global footwear platform.",
    impact:
      "Zero payment-related production incidents post-launch. Self-service cancellations reduced manual CS intervention. Forter fraud detection hardened transaction security across all payment methods.",
    tech: ["Next.js", "Node.js", "GraphQL", "Braintree", "PayPal", "Klarna", "Apple Pay", "Forter", "AWS CloudWatch"],
    category: "Full Stack",
    featured: false,
    demo: "https://reebok.com",
  },
  {
    id: "nuhire-hr-platform",
    title: "Nuhire — Internal HR Platform",
    tagline: "AI-powered resume parsing + ATS tracking built end-to-end",
    description:
      "Built candidate management UI (Next.js) and integrated AI-powered resume parsing on the backend (Express.js + OpenAI) — automating structured data extraction, eliminating manual entry per applicant. Created ATS tracking system end to end.",
    impact:
      "Automated structured candidate data extraction — eliminated manual data entry per applicant across the entire Nuhire HR workflow.",
    tech: ["Next.js", "Express.js", "OpenAI", "TypeScript"],
    category: "AI/ML",
    featured: false,
  },
  {
    id: "ado-front-viaje",
    title: "A.D.O. Front Viaje — Transport Platform",
    tagline: "Node.js upgrade and full dependency migration for Mexico's largest bus platform",
    description:
      "Executed Node.js version migration and full npm dependency upgrade for one of Mexico's largest transport platforms, resolving all compatibility blockers within the contracted timeline.",
    impact:
      "All compatibility blockers resolved on time. Platform stability maintained throughout the migration with zero regression in production traffic.",
    tech: ["Node.js", "React.js"],
    category: "Full Stack",
    featured: false,
  },
  {
    id: "eddie-bauer",
    title: "Eddie Bauer — Sparc Digital",
    tagline: "REST APIs and payment integrations shipped within 60 days of joining",
    description:
      "Shipped REST APIs and payment integrations (Braintree, PayPal, Klarna, Apple Pay, Forter) to production within 60 days of joining. Conducted code reviews, implemented Reset Password feature, and contributed bug fixes across a high-volume codebase.",
    impact:
      "Payment integrations live within 60 days. High-quality standards maintained through code reviews across 10+ API modules.",
    tech: ["Node.js", "REST APIs", "Braintree", "PayPal", "Klarna", "Apple Pay", "Forter"],
    category: "Backend",
    featured: false,
  },
];
