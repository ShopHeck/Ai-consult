import { TeamMember } from '@/types';

export const team: TeamMember[] = [
  {
    name: 'Alex Rivera',
    role: 'Founder & CEO',
    bio: 'Former head of ML infrastructure at a Fortune 100 healthcare company. 15+ years building secure, scalable AI systems for regulated industries. Founded PrivateAI Consulting to bridge the gap between cutting-edge AI and enterprise data privacy requirements.',
    image: '/images/team/ceo.jpg',
    linkedin: '#',
  },
  {
    name: 'Dr. Priya Patel',
    role: 'Chief Technology Officer',
    bio: 'PhD in Computer Science from Stanford with a focus on distributed systems and model optimization. Previously led the private cloud AI team at a major defense contractor. Expert in air-gapped deployments and FIPS-compliant infrastructure.',
    image: '/images/team/cto.jpg',
    linkedin: '#',
  },
  {
    name: 'Marcus Chen',
    role: 'Lead ML Engineer',
    bio: 'Specialist in LLM fine-tuning and inference optimization. Contributed to open-source projects including vLLM and llama.cpp. Has deployed private LLMs at scale for clients across healthcare, finance, and government sectors.',
    image: '/images/team/lead-engineer.jpg',
    linkedin: '#',
  },
  {
    name: 'Sarah Okonkwo',
    role: 'Head of Security & Compliance',
    bio: 'CISSP, CISM certified with 12 years in cybersecurity. Former compliance lead at a top-4 consulting firm. Ensures every deployment meets or exceeds HIPAA, SOC 2, FedRAMP, and ISO 27001 requirements.',
    image: '/images/team/security-lead.jpg',
    linkedin: '#',
  },
];
