import { Shield } from 'lucide-react';
import Container from '@/components/ui/Container';
import AnimatedSection from '@/components/ui/AnimatedSection';

const certifications = [
  { name: 'HIPAA', description: 'Health Insurance Portability' },
  { name: 'SOC 2', description: 'Type II Certified' },
  { name: 'FedRAMP', description: 'High Authorization' },
  { name: 'ISO 27001', description: 'Information Security' },
];

export default function TrustSignals() {
  return (
    <section className="bg-navy-900 py-16 lg:py-20">
      <Container>
        <AnimatedSection>
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-wider text-navy-500 mb-8">
              Compliance & Certifications We Deploy Against
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-12">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="flex items-center gap-3 rounded-lg border border-white/5 bg-navy-800/30 px-6 py-4"
                >
                  <Shield className="h-8 w-8 text-accent-500/70" />
                  <div className="text-left">
                    <div className="text-sm font-bold text-white">{cert.name}</div>
                    <div className="text-xs text-navy-500">{cert.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
