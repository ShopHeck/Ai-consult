import { Lock, Server, ShieldCheck } from 'lucide-react';
import Container from '@/components/ui/Container';
import AnimatedSection from '@/components/ui/AnimatedSection';

const values = [
  {
    icon: Lock,
    title: 'Your Data Never Leaves',
    description:
      'Every model runs entirely within your infrastructure. No data is transmitted to external servers — ever. Your sensitive information stays exactly where you control it.',
  },
  {
    icon: Server,
    title: 'Production-Ready LLMs',
    description:
      'We deploy optimized, battle-tested language models that handle enterprise workloads. High availability, low latency, and designed for the demands of real-world operations.',
  },
  {
    icon: ShieldCheck,
    title: 'Industry Compliance',
    description:
      'From HIPAA to FedRAMP, SOC 2 to ISO 27001 — our deployments are built for regulated industries. We handle the compliance complexity so you can focus on results.',
  },
];

export default function ValueProposition() {
  return (
    <section className="bg-navy-900 py-20 lg:py-28">
      <Container>
        <div className="grid gap-8 md:grid-cols-3">
          {values.map((value, index) => (
            <AnimatedSection key={value.title} delay={index * 0.1}>
              <div className="rounded-xl border border-white/5 bg-navy-800/50 p-8 transition-colors hover:border-accent-500/20">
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
  );
}
