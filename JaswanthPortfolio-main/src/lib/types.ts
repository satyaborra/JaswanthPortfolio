import type { LucideIcon } from 'lucide-react';

export type Section = {
  id: string;
  label: string;
  icon: LucideIcon;
};

export type ContactInfo = {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
};

export type HistoryItem = {
  company: string;
  role: string;
  date: string;
  location: string;
  description: string;
};

export type EducationItem = {
  institution: string;
  degree: string;
  date: string;
  location: string;
  description: string;
};

export type Skill = {
    name: string;
    proficiency?: number;
    description?: string;
    icon?: LucideIcon;
}

export type SkillCategory = {
    name: string;
    skills: Skill[];
}

export type Project = {
  name: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  image: string;
  imageHint: string;
};

export type Award = {
  name: string;
  issuer: string;
  date: string;
  description?: string;
};

export type Interest = {
  name: string;
  icon: LucideIcon;
  description: string;
};
