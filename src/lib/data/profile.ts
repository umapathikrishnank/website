import type { Profile } from "@/lib/types";

export const profile: Profile = {
  name: "Umapathi K",
  firstName: "Umapathi",
  headline: "Full Stack Engineer",
  subheadlines: [
    "Full Stack Engineer",
    "Backend Systems Builder",
    "Frontend Architect",
    "Payment Systems Expert",
    "AWS Cloud Engineer",
  ],
  bio: "Full stack engineer with 4+ years shipping production systems end-to-end — from event-driven AWS backends to pixel-perfect React UIs. I specialise in payment integrations, multi-region platform delivery, and building systems that scale without drama.",
  location: "Chennai, India",
  email: "umapathikrishnank@gmail.com",
  resumeUrl: "/resume.pdf",
  socials: {
    github: "https://github.com/Umapathikrishnan",
    linkedin: "https://www.linkedin.com/in/umapathi-krishnan-236820185/",
    youtube: "https://www.youtube.com/@codeclover3167",
  },
  stats: {
    yearsExp: 4,
    projectsShipped: 15,
    integrationsShipped: 6,
    companiesImpacted: 6,
  },
  openToWork: true,
  aboutStory:
    "I own features from schema design to shipped UI — eliminating the overhead of cross-team handoffs and shipping faster. I've built multi-gateway payment systems, event-driven AWS architectures, Redis-cached APIs, and migration projects that cut build times by 60%. All in production, at scale, with zero critical incidents. Currently building a CTV performance marketing platform.",
  aboutStrengths: [
    {
      icon: "Layers",
      title: "Full Stack Ownership",
      description:
        "From database schema to pixel-perfect UI — I own the full journey of a feature without cross-team handoffs.",
    },
    {
      icon: "Zap",
      title: "Payment Systems",
      description:
        "Zero post-launch payment failures across 6+ gateway integrations: Braintree, PayPal, Klarna, Apple Pay, Tabby, Tamara.",
    },
    {
      icon: "Users",
      title: "Production at Scale",
      description:
        "Shipped across global e-commerce platforms serving hundreds of thousands of daily transactions — performance, reliability, zero critical incidents post-launch.",
    },
    {
      icon: "GitBranch",
      title: "AWS Event-Driven Architecture",
      description:
        "Hands-on with Lambda, EventBridge, SQS, SNS, Secrets Manager, and App Runner for scalable, decoupled services.",
    },
  ],
};
