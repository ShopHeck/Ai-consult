import Link from 'next/link';
import { Server, Brain, Compass, ShieldCheck, Puzzle, ArrowRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { services } from '@/data/services';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Server,
  Brain,
  Compass,
  ShieldCheck,
  Puzzle,
};

export default function ServicesOverview() {
  return (
    <section className="bg-navy-950 py-20 lg:py-28">
      <Container>
        <AnimatedSection>
          <SectionHeading
            title="What We Do"
            subtitle="End-to-end private AI solutions — from strategy to deployment to ongoing support."
          />
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <AnimatedSection key={service.id} delay={index * 0.08}>
                <Link
                  href={`/services#${service.id}`}
                  className="group block rounded-xl border border-white/5 bg-navy-900/50 p-6 transition-all hover:border-accent-500/20 hover:bg-navy-800/50"
                >
                  {Icon && <Icon className="h-8 w-8 text-accent-500" />}
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-navy-400 leading-relaxed">
                    {service.shortDescription}
                  </p>
                  <span className="mt-4 inline-flex items-center text-sm font-medium text-accent-400 transition-colors group-hover:text-accent-300">
                    Learn more
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </AnimatedSection>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
