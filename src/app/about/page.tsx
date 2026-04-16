import type { Metadata } from 'next';
import { Lock, Cpu, Users, ArrowRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import AnimatedSection from '@/components/ui/AnimatedSection';
import Button from '@/components/ui/Button';
import { team } from '@/data/team';

export const metadata: Metadata = {
  title: 'About',
  description:
    'PrivateAI Consulting was founded to bridge the gap between cutting-edge AI and enterprise data privacy. Meet our team of experts.',
};

const values = [
  {
    icon: Lock,
    title: 'Privacy First',
    description:
      'Data sovereignty isn\'t a feature we bolt on — it\'s the foundation of everything we build. Every architecture decision, every deployment, every line of code starts with the question: "Does this keep the client\'s data under their control?"',
  },
  {
    icon: Cpu,
    title: 'Technical Excellence',
    description:
      'We don\'t cut corners. Our deployments are production-grade from day one — optimized for performance, built for reliability, and documented for maintainability. We hold ourselves to the same engineering standards as the most demanding organizations we serve.',
  },
  {
    icon: Users,
    title: 'Client Partnership',
    description:
      'We invest in understanding your organization\'s unique challenges, culture, and goals. Our best work happens when we\'re treated as an extension of your team — not just a vendor. We succeed when you succeed.',
  },
];

const milestones = [
  {
    year: '2021',
    title: 'Founded',
    description: 'PrivateAI Consulting launched with a mission to make enterprise AI accessible without compromising data privacy.',
  },
  {
    year: '2022',
    title: 'First Healthcare Deployment',
    description: 'Deployed our first HIPAA-compliant LLM for a regional healthcare network, proving private AI could match cloud performance.',
  },
  {
    year: '2023',
    title: 'Expanded to Finance & Government',
    description: 'Achieved SOC 2 Type II compliance and FedRAMP High authorization for deployments, opening doors to financial services and federal agencies.',
  },
  {
    year: '2024',
    title: '20+ Successful Deployments',
    description: 'Crossed 20 production deployments across healthcare, finance, legal, and government — with zero data breaches and 99.9%+ uptime.',
  },
  {
    year: '2025',
    title: 'Growing the Team',
    description: 'Expanded our team of specialists to meet growing demand as more organizations recognize the need for private AI infrastructure.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy-950 pt-32 pb-20 lg:pt-40 lg:pb-28">
        <Container>
          <AnimatedSection>
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                About Us
              </h1>
              <p className="mt-6 text-lg text-navy-400">
                We founded PrivateAI Consulting because we believe organizations
                shouldn&apos;t have to choose between the power of AI and the security
                of their data. Every business deserves access to transformative AI
                technology — on their own terms.
              </p>
            </div>
          </AnimatedSection>
        </Container>
      </section>

      {/* Mission & Values */}
      <section className="bg-navy-900 py-20 lg:py-28">
        <Container>
          <AnimatedSection>
            <SectionHeading
              title="Our Values"
              subtitle="The principles that guide every deployment, every recommendation, and every relationship."
            />
          </AnimatedSection>

          <div className="grid gap-8 md:grid-cols-3">
            {values.map((value, index) => (
              <AnimatedSection key={value.title} delay={index * 0.1}>
                <div className="rounded-xl border border-white/5 bg-navy-800/50 p-8 h-full">
                  <value.icon className="h-10 w-10 text-accent-500" />
                  <h3 className="mt-4 text-xl font-semibold text-white">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-navy-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      {/* Timeline */}
      <section className="bg-navy-950 py-20 lg:py-28">
        <Container>
          <AnimatedSection>
            <SectionHeading
              title="Our Journey"
              subtitle="From a founding vision to 20+ successful enterprise deployments."
            />
          </AnimatedSection>

          <div className="mx-auto max-w-3xl">
            <div className="relative border-l border-white/10 pl-8 space-y-12">
              {milestones.map((milestone, index) => (
                <AnimatedSection key={milestone.year} delay={index * 0.1}>
                  <div className="relative">
                    <div className="absolute -left-10.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent-500 bg-navy-950">
                      <div className="h-2 w-2 rounded-full bg-accent-500" />
                    </div>
                    <span className="text-sm font-bold text-accent-400">
                      {milestone.year}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-white">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 text-navy-400 leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Team */}
      <section className="bg-navy-900 py-20 lg:py-28">
        <Container>
          <AnimatedSection>
            <SectionHeading
              title="Our Team"
              subtitle="Experienced specialists in AI, security, compliance, and enterprise infrastructure."
            />
          </AnimatedSection>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <AnimatedSection key={member.name} delay={index * 0.1}>
                <div className="rounded-xl border border-white/5 bg-navy-800/50 p-6 text-center">
                  {/* Avatar placeholder */}
                  <div className="mx-auto h-24 w-24 rounded-full bg-gradient-to-br from-accent-500/20 to-accent-600/20 flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-accent-400">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-accent-400">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm text-navy-400 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-navy-950 py-20 lg:py-28">
        <Container>
          <AnimatedSection>
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent-600 to-accent-500 px-8 py-16 text-center sm:px-16">
              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-white sm:text-4xl">
                  Join Us in Shaping the Future of Private AI
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-lg text-blue-100">
                  Whether you&apos;re exploring AI for the first time or scaling an existing
                  deployment, we&apos;d love to hear from you.
                </p>
                <div className="mt-8">
                  <Button
                    href="/contact"
                    variant="secondary"
                    size="lg"
                    className="border-white text-white hover:bg-white/20"
                  >
                    Get in Touch
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </Container>
      </section>
    </>
  );
}
