export interface Profile {
  name: string;
  firstName: string;
  headline: string;
  subheadlines: string[];
  bio: string;
  location: string;
  email: string;
  resumeUrl: string;
  socials: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    youtube?: string;
    website?: string;
  };
  stats: {
    yearsExp: number;
    projectsShipped: number;
    integrationsShipped: number;
    companiesImpacted: number;
  };
  openToWork: boolean;
  aboutStory: string;
  aboutStrengths: { icon: string; title: string; description: string }[];
}

export interface Experience {
  id: string;
  company: string;
  companyUrl?: string;
  role: string;
  startDate: string;
  endDate: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  bullets: string[];
  tech: string[];
  current?: boolean;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  impact: string;
  tech: string[];
  category: 'Frontend' | 'Backend' | 'Full Stack' | 'Open Source' | 'AI/ML';
  featured: boolean;
  github?: string;
  demo?: string;
  image?: string;
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  featured?: boolean;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  verifyUrl?: string;
  badge?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  readTime: string;
}
