export interface Project {
  id: string;
  title: string;
  subtitle: string;
  technologies: string[];
  description: string[];
  impact: string;
  detailsLabel: string;
  githubUrl?: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  score: string;
}

export interface CertificationItem {
  title: string;
  provider: string;
}

export type ThemeType = 'dark' | 'light';
