export type Industry = 'healthcare' | 'finance' | 'legal' | 'government' | 'technology';

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  deliverables: string[];
  relevantIndustries: Industry[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: Industry;
  summary: string;
  challenge: string;
  solution: string;
  results: ResultMetric[];
  technologies: string[];
  testimonial?: Testimonial;
  featuredImage: string;
  duration: string;
}

export interface ResultMetric {
  value: string;
  label: string;
  description?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin?: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  title: string;
  company: string;
  industry: Industry;
}

export interface NavItem {
  label: string;
  href: string;
}
