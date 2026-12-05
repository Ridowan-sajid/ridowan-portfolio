export type FileId = 'README.md' | 'projects.tsx' | 'experience.log' | 'contact.ts';
export type ProjectId =
  | 'erp-crm'
  | 'whatsapp-automation'
  | 'alynas-resort'
  | 'gaming-community'
  | 'altiosforce'
  | 'ecommerce-platform'
  | 'academiahub';
export type ProjectCategory = 'Full-Stack' | 'Backend / APIs' | 'Frontend';

export interface ProjectRecord {
  id: ProjectId;
  title: string;
  category: ProjectCategory;
  description: string;
  metrics: string[];
  tech: string[];
  image?: string[];
  url: string;
  mockupStats: Array<{ label: string; val: string }>;
}

export interface ExperienceRecord {
  hash: string;
  branch: string;
  role: string;
  company: string;
  period: string;
  bullets: string[];
  diffBefore: string;
  diffAfter: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}
