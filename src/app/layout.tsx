import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'PrivateAI Consulting | Enterprise AI Without Compromising Data Privacy',
    template: '%s | PrivateAI Consulting',
  },
  description:
    'We deploy production-ready LLMs on your private infrastructure. HIPAA, SOC 2, and FedRAMP compliant AI solutions for healthcare, finance, legal, and government.',
  keywords: [
    'private LLM',
    'enterprise AI',
    'HIPAA compliant AI',
    'on-premise LLM',
    'private AI deployment',
    'secure AI consulting',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
