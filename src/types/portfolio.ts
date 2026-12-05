export type FileId = 'README.md' | 'projects.tsx' | 'experience.log' | 'package.json' | 'contact.ts';
export type ProjectId = 'erp-crm' | 'whatsapp-automation' | 'alynas-resort';
export type ProjectView = 'preview' | 'diagram';
export type ProjectCategory = 'Full-Stack' | 'Backend / APIs' | 'Frontend';

export interface ProjectRecord {
  id: ProjectId;
  title: string;
  category: ProjectCategory;
  description: string;
  metrics: string[];
  tech: string[];
  url: string;
  mockupStats: Array<{ label: string; val: string }>;
  diagramNodes: Array<{ step: string; name: string; detail: string }>;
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

export interface PackageDependency {
  name: string;
  version: string;
  note: string;
}

export interface PackageDependencies {
  backendAndApis: PackageDependency[];
  frontendAndUi: PackageDependency[];
  databaseAndInfra: PackageDependency[];
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}
