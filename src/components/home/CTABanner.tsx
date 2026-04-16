import { ArrowRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import AnimatedSection from '@/components/ui/AnimatedSection';

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
}

export default function CTABanner({
  title = 'Ready to Deploy AI On Your Terms?',
  subtitle = 'Schedule a free consultation to discuss how private LLMs can transform your organization — without compromising data security.',
  buttonText = 'Schedule a Free Consultation',
  buttonHref = '/contact',
}: CTABannerProps) {
  return (
    <section className="bg-navy-900 py-20 lg:py-28">
      <Container>
        <AnimatedSection>
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent-600 to-accent-500 px-8 py-16 text-center sm:px-16">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 25% 25%, white 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-blue-100">
                {subtitle}
              </p>
              <div className="mt-8">
                <Button
                  href={buttonHref}
                  variant="secondary"
                  size="lg"
                  className="border-white text-white hover:bg-white/20"
                >
                  {buttonText}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
