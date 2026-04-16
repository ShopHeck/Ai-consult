'use client';

import { useState } from 'react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import AnimatedSection from '@/components/ui/AnimatedSection';
import CaseStudyCard from '@/components/portfolio/CaseStudyCard';
import IndustryFilter from '@/components/portfolio/IndustryFilter';
import { caseStudies } from '@/data/case-studies';

export default function PortfolioPage() {
  const [filter, setFilter] = useState('all');

  const filtered =
    filter === 'all'
      ? caseStudies
      : caseStudies.filter((s) => s.industry === filter);

  return (
    <>
      <section className="bg-navy-950 pt-32 pb-20 lg:pt-40 lg:pb-28">
        <Container>
          <AnimatedSection>
            <SectionHeading
              title="Case Studies"
              subtitle="See how we've helped organizations deploy private AI solutions that deliver measurable results — without compromising data security."
            />
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <IndustryFilter selected={filter} onSelect={setFilter} />
          </AnimatedSection>

          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((study, index) => (
              <AnimatedSection key={study.slug} delay={index * 0.1}>
                <CaseStudyCard study={study} />
              </AnimatedSection>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-navy-400 py-12">
              No case studies found for this industry.
            </p>
          )}
        </Container>
      </section>
    </>
  );
}
