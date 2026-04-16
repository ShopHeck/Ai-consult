import type { Metadata } from 'next';
import { Server, Brain, Compass, ShieldCheck, Puzzle, ArrowRight, CheckCircle } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import AnimatedSection from '@/components/ui/AnimatedSection';
import Button from '@/components/ui/Button';
import { services } from '@/data/services';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Private LLM deployment, model fine-tuning, AI strategy consulting, security audits, and system integration for regulated industries.',
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Server,
  Brain,
  Compass,
  ShieldCheck,
  Puzzle,
};

const processSteps = [
  {
    step: '01',
    title: 'Discovery',
    description: 'We assess your data, infrastructure, regulatory requirements, and identify the highest-impact AI opportunities.',
  },
  {
    step: '02',
    title: 'Architecture',
    description: 'We design a secure deployment architecture tailored to your infrastructure, compliance needs, and performance targets.',
  },
  {
    step: '03',
    title: 'Deployment',
    description: 'We deploy, fine-tune, and optimize your private LLM — integrating it with existing systems and workflows.',
  },
  {
    step: '04',
    title: 'Support',
    description: 'Ongoing monitoring, model updates, performance optimization, and compliance maintenance to keep your AI running at peak.',
  },
];

const technologies = [
  'Llama 3',
  'Mistral',
  'Mixtral',
  'Phi-3',
  'Falcon',
  'vLLM',
  'TensorRT-LLM',
  'Ollama',
  'Kubernetes',
  'NVIDIA GPUs',
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy-950 pt-32 pb-20 lg:pt-40 lg:pb-28">
        <Container>
          <AnimatedSection>
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Our Services
              </h1>
              <p className="mt-6 text-lg text-navy-400">
                End-to-end private AI solutions — from initial strategy through production
                deployment and ongoing optimization. Every service designed with data
                sovereignty at its core.
              </p>
            </div>
          </AnimatedSection>
        </Container>
      </section>

      {/* Services Detail */}
      <section className="bg-navy-900 py-20 lg:py-28">
        <Container>
          <div className="space-y-20 lg:space-y-32">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon];
              const isReversed = index % 2 === 1;
              return (
                <AnimatedSection key={service.id}>
                  <div
                    id={service.id}
                    className="scroll-mt-24"
                  >
                    <div
                      className={`flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16 ${
                        isReversed ? 'lg:flex-row-reverse' : ''
                      }`}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4">
                          {Icon && (
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent-500/10">
                              <Icon className="h-6 w-6 text-accent-500" />
                            </div>
                          )}
                          <h2 className="text-2xl font-bold text-white sm:text-3xl">
                            {service.title}
                          </h2>
                        </div>
                        <p className="text-navy-300 leading-relaxed">
                          {service.fullDescription}
                        </p>
                      </div>
                      <div className="flex-1 rounded-xl border border-white/5 bg-navy-800/50 p-8">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-400 mb-4">
                          What You Get
                        </h3>
                        <ul className="space-y-3">
                          {service.deliverables.map((deliverable) => (
                            <li key={deliverable} className="flex items-start gap-3">
                              <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                              <span className="text-navy-200">{deliverable}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="bg-navy-950 py-20 lg:py-28">
        <Container>
          <AnimatedSection>
            <SectionHeading
              title="How We Work"
              subtitle="A proven process refined across dozens of enterprise deployments."
            />
          </AnimatedSection>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <AnimatedSection key={step.step} delay={index * 0.1}>
                <div className="rounded-xl border border-white/5 bg-navy-900/50 p-6">
                  <span className="text-3xl font-bold text-accent-500/30">
                    {step.step}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-navy-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      {/* Tech Stack */}
      <section className="bg-navy-900 py-20 lg:py-28">
        <Container>
          <AnimatedSection>
            <SectionHeading
              title="Technologies We Deploy"
              subtitle="We are model-agnostic and infrastructure-flexible. We choose the best tools for your specific requirements."
            />
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {technologies.map((tech) => (
                <div
                  key={tech}
                  className="rounded-lg border border-white/5 bg-navy-800/50 px-6 py-3 text-sm font-medium text-navy-200"
                >
                  {tech}
                </div>
              ))}
            </div>
          </AnimatedSection>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-navy-950 py-20 lg:py-28">
        <Container>
          <AnimatedSection>
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent-600 to-accent-500 px-8 py-16 text-center sm:px-16">
              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-white sm:text-4xl">
                  Let&apos;s Find the Right Solution for Your Organization
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-lg text-blue-100">
                  Every organization has unique requirements. We&apos;ll help you identify the
                  best approach for your data, infrastructure, and compliance needs.
                </p>
                <div className="mt-8">
                  <Button
                    href="/contact"
                    variant="secondary"
                    size="lg"
                    className="border-white text-white hover:bg-white/20"
                  >
                    Start a Conversation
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
