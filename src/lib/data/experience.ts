import type { Experience } from "@/lib/types";

export const experiences: Experience[] = [
  {
    id: "nulogic",
    company: "NULogic",
    companyUrl: "https://nulogic.io",
    role: "Full Stack Engineer",
    startDate: "Jun 2022",
    endDate: "Present",
    location: "Chennai, India · Remote",
    type: "Full-time",
    current: true,
    bullets: [
      "Built NestJS backend services and React UI for a CTV performance marketing platform — event-driven workflows (EventBridge + SQS), compare-analytics feature, and zero-downtime deployments on AWS App Runner with CloudWatch monitoring.",
      "Migrated a legacy web portal to React + Vite + TypeScript, cutting build time by ~60%; shipped a 20+ component ShadCN + Tailwind library adopted across all device sizes and reduced design revision rounds from 3 to 1.",
      "Owned full-stack delivery for a multi-country luxury retail platform — Redis caching on high-traffic API routes, Tabby/Tamara BNPL integrations (backend gateway + frontend widget), and led Arabic RTL rollout resolving 15+ layout issues to unlock regional market launch.",
      "Integrated 4 payment gateways (Braintree, PayPal, Klarna, Apple Pay) + Forter fraud detection on a global e-commerce platform; zero payment-related production incidents post-launch across hundreds of thousands of daily transactions.",
      "Designed GraphQL APIs and Next.js UI for order management self-service flows on a global footwear platform, reducing manual customer support intervention and monitoring AWS CloudWatch during UAT to resolve 6 pre-production issues.",
      "Integrated AI-powered resume parsing using HuggingFace in an Express.js backend, automating structured candidate data extraction and eliminating manual data entry per applicant on an internal HR platform.",
      "Executed Node.js version migration and full npm dependency upgrade for a high-traffic transport platform, resolving all compatibility blockers within the contracted timeline.",
    ],
    tech: [
      "React", "Next.js", "NestJS", "Node.js", "TypeScript", "GraphQL",
      "Vue.js", "Nuxt.js", "Redis", "AWS Lambda", "EventBridge", "SQS",
      "App Runner", "CloudWatch", "Braintree", "PayPal", "HuggingFace",
    ],
  },
];
