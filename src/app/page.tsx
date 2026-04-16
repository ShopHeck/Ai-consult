import Hero from '@/components/home/Hero';
import ValueProposition from '@/components/home/ValueProposition';
import ServicesOverview from '@/components/home/ServicesOverview';
import TrustSignals from '@/components/home/TrustSignals';
import Testimonials from '@/components/home/Testimonials';
import CTABanner from '@/components/home/CTABanner';

export default function Home() {
  return (
    <>
      <Hero />
      <ValueProposition />
      <ServicesOverview />
      <TrustSignals />
      <Testimonials />
      <CTABanner />
    </>
  );
}
