export interface ProjectFeature {
  icon: string;
  title: string;
  desc: string;
}

export interface TechCategory {
  title: string;
  items: string[];
}

export interface Impact {
  value: string;
  label: string;
}

export interface ResearchChallenge {
  problem: string;
  solution: string;
}

export interface Project {
  id: number;
  title: string;
  subtitle: string;
  problem: string;
  challenges: string[];
  solution: string;
  features: ProjectFeature[];
  techCategories: TechCategory[];
  impact: Impact[];
  color: string;
  preview: string;
  year: string;
  github?: string;
  live?: string;
  researchProblems: ResearchChallenge[];
}

export interface ProjectCard {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  color: string;
  preview: string;
  year: string;
}