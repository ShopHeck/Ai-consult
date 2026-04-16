import Link from 'next/link';
import { Shield, Mail, Phone, MapPin } from 'lucide-react';
import Container from '@/components/ui/Container';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const serviceLinks = [
  { label: 'Private LLM Deployment', href: '/services#private-llm-deployment' },
  { label: 'Model Fine-Tuning', href: '/services#model-fine-tuning' },
  { label: 'AI Strategy Consulting', href: '/services#ai-strategy-consulting' },
  { label: 'Security & Compliance', href: '/services#security-compliance-audits' },
  { label: 'System Integration', href: '/services#system-integration' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-navy-950">
      <Container className="py-12 lg:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <Shield className="h-7 w-7 text-accent-500" />
              <span className="text-lg font-bold text-white">
                Private<span className="text-accent-400">AI</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-navy-400">
              Enterprise AI solutions that keep your data where it belongs — under your control.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-navy-400 transition-colors hover:text-accent-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-navy-400 transition-colors hover:text-accent-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-2 text-sm text-navy-400">
                <Mail className="h-4 w-4 text-accent-500" />
                contact@privateai.consulting
              </li>
              <li className="flex items-center gap-2 text-sm text-navy-400">
                <Phone className="h-4 w-4 text-accent-500" />
                (555) 987-6543
              </li>
              <li className="flex items-start gap-2 text-sm text-navy-400">
                <MapPin className="h-4 w-4 mt-0.5 text-accent-500" />
                <span>San Francisco, CA<br />United States</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/5 pt-8 text-center text-sm text-navy-500">
          <p>&copy; {new Date().getFullYear()} PrivateAI Consulting. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
