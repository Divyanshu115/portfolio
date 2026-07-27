export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: 'Full Stack' | 'AI & ML' | 'IoT & Cloud';
  thumbnail: string;
  tags: string[];
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
  highlights: string[];
}

export interface Skill {
  name: string;
  iconName: string;
  category: 'Languages & Core' | 'Frontend & Web' | 'Backend & DB' | 'AI, IoT & Tools';
  description?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Internship' | 'Full-time' | 'Contract';
  achievements: string[];
  technologies: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  details?: string;
}

export interface Certification {
  name: string;
  issuer: string;
}

export interface Stat {
  label: string;
  value: string;
  description: string;
}

export type NavSection = 'hero' | 'about' | 'skills' | 'projects' | 'experience' | 'education' | 'contact';

export type ThemeAccent = 'cyan' | 'emerald' | 'violet' | 'amber';

export interface ThemeConfig {
  name: ThemeAccent;
  label: string;
  colorHex: string;
  rgb: string;
}
