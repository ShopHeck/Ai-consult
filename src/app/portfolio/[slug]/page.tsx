import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Clock, Quote, CheckCircle } from 'lucide-react';
import Container from '@/components/ui/Container';
import AnimatedSection from '@/components/ui/AnimatedSection';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { caseStudies } from '@/data/case-studies';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.summary,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);

  if (!study) {
    notFound();
  }

  return (
    <>
      {/* Header */}
      <section className="bg-navy-950 pt-32 pb-16 lg:pt-40 lg:pb-20">
        <Container>
          <AnimatedSection>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1 text-sm text-navy-400 hover:text-accent-400 transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Portfolio
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Badge industry={study.industry} />
              <span className="flex items-center gap-1 text-sm text-navy-500">
                <Clock className="h-4 w-4" />
                {study.duration}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              {study.title}
            </h1>
            <p className="mt-4 text-lg text-navy-400 max-w-3xl">
              {study.summary}
            </p>
            <p className="mt-2 text-sm text-navy-500">
              Client: {study.client}
            </p>
          </AnimatedSection>
        </Container>
      </section>

      {/* Results Metrics */}
      <section className="bg-navy-900 py-12 lg:py-16">
        <Container>
          <AnimatedSection>
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {study.results.map((metric, index) => (
                <div key={metric.label} className="text-center">
                  <div className="text-3xl font-bold text-accent-400 sm:text-4xl">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-sm font-medium text-white">
                    {metric.label}
                  </div>
                  {metric.description && (
                    <div className="mt-1 text-xs text-navy-500">
                      {metric.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </AnimatedSection>
        </Container>
      </section>

      {/* Challenge & Solution */}
      <section className="bg-navy-950 py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-4xl space-y-16">
            <AnimatedSection>
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">The Challenge</h2>
                <p className="text-navy-300 leading-relaxed">{study.challenge}</p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Our Solution</h2>
                <p className="text-navy-300 leading-relaxed">{study.solution}</p>
              </div>
            </AnimatedSection>

            {/* Technologies Used */}
            <AnimatedSection delay={0.2}>
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Technologies Used</h2>
                <div className="flex flex-wrap gap-2">
                  {study.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-navy-800/50 px-4 py-2 text-sm text-navy-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* Testimonial */}
            {study.testimonial && (
              <AnimatedSection delay={0.3}>
                <div className="rounded-xl border border-white/5 bg-navy-900/50 p-8">
                  <Quote className="h-8 w-8 text-accent-500/30" />
                  <blockquote className="mt-4 text-lg text-navy-200 leading-relaxed italic">
                    &ldquo;{study.testimonial.quote}&rdquo;
                  </blockquote>
                  <div className="mt-4">
                    <div className="font-semibold text-white">
                      {study.testimonial.author}
                    </div>
                    <div className="text-sm text-navy-400">
                      {study.testimonial.title}, {study.testimonial.company}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            )}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-navy-900 py-20 lg:py-28">
        <Container>
          <AnimatedSection>
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent-600 to-accent-500 px-8 py-16 text-center sm:px-16">
              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-white sm:text-4xl">
                  Want Similar Results?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-lg text-blue-100">
                  Every deployment starts with a conversation. Let&apos;s discuss how private
                  AI can transform your organization.
                </p>
                <div className="mt-8">
                  <Button
                    href="/contact"
                    variant="secondary"
                    size="lg"
                    className="border-white text-white hover:bg-white/20"
                  >
                    Schedule a Consultation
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
