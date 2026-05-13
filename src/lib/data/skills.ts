import type { SkillCategory } from "@/lib/types";

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    icon: "Code2",
    skills: [
      { name: "TypeScript", featured: true },
      { name: "JavaScript", featured: true },
      { name: "HTML5" },
      { name: "CSS3 / SCSS" },
      { name: "SQL" },
    ],
  },
  {
    name: "Frontend",
    icon: "Monitor",
    skills: [
      { name: "React.js", featured: true },
      { name: "Next.js", featured: true },
      { name: "Vue.js", featured: true },
      { name: "Nuxt.js" },
      { name: "Tailwind CSS", featured: true },
      { name: "ShadCN" },
      { name: "Vite" },
      { name: "Redux / Zustand" },
      { name: "React Native" },
    ],
  },
  {
    name: "Backend",
    icon: "Server",
    skills: [
      { name: "Node.js", featured: true },
      { name: "NestJS", featured: true },
      { name: "Express.js" },
      { name: "GraphQL", featured: true },
      { name: "REST APIs" },
      { name: "MongoDB" },
      { name: "Redis" },
      { name: "SQL" },
    ],
  },
  {
    name: "AWS & Cloud",
    icon: "Cloud",
    skills: [
      { name: "AWS Lambda", featured: true },
      { name: "EventBridge", featured: true },
      { name: "SQS / SNS" },
      { name: "App Runner" },
      { name: "CloudWatch" },
      { name: "Secrets Manager" },
      { name: "IAM / IAM Identity Center" },
      { name: "GCP" },
    ],
  },
  {
    name: "Payments & Tools",
    icon: "Wrench",
    skills: [
      { name: "Braintree", featured: true },
      { name: "PayPal / Klarna" },
      { name: "Apple Pay" },
      { name: "Tabby / Tamara" },
      { name: "Forter (Fraud)" },
      { name: "CommerceTools" },
      { name: "Contentstack" },
      { name: "HuggingFace AI" },
      { name: "Figma" },
      { name: "Postman" },
    ],
  },
];
