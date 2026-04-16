import { Quote } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import AnimatedSection from '@/components/ui/AnimatedSection';
import Badge from '@/components/ui/Badge';
import { testimonials } from '@/data/testimonials';

export default function Testimonials() {
  return (
    <section className="bg-navy-950 py-20 lg:py-28">
      <Container>
        <AnimatedSection>
          <SectionHeading
            title="What Our Clients Say"
            subtitle="Leaders in regulated industries trust us with their most sensitive AI deployments."
          />
        </AnimatedSection>

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={testimonial.author} delay={index * 0.1}>
              <div className="rounded-xl border border-white/5 bg-navy-900/50 p-8">
                <Quote className="h-8 w-8 text-accent-500/30" />
                <blockquote className="mt-4 text-lg text-navy-200 leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-white">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-navy-400">
                      {testimonial.title}, {testimonial.company}
                    </div>
                  </div>
                  <Badge industry={testimonial.industry} />
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}
