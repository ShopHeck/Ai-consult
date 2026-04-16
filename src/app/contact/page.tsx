'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import AnimatedSection from '@/components/ui/AnimatedSection';
import Button from '@/components/ui/Button';

interface ContactFormData {
  name: string;
  email: string;
  company: string;
  industry: string;
  message: string;
}

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = (data: ContactFormData) => {
    // In production, this would send to a form service (Formspree, etc.)
    console.log('Form submitted:', data);
    setIsSubmitted(true);
  };

  return (
    <>
      <section className="bg-navy-950 pt-32 pb-20 lg:pt-40 lg:pb-28">
        <Container>
          <AnimatedSection>
            <SectionHeading
              title="Get in Touch"
              subtitle="Ready to deploy private AI? Have questions about our approach? We'd love to hear from you."
            />
          </AnimatedSection>

          <div className="grid gap-12 lg:grid-cols-5">
            {/* Contact Form */}
            <AnimatedSection className="lg:col-span-3" delay={0.1}>
              <div className="rounded-xl border border-white/5 bg-navy-900/50 p-8">
                {isSubmitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <CheckCircle className="h-16 w-16 text-emerald-500 mb-4" />
                    <h3 className="text-2xl font-bold text-white">Thank You!</h3>
                    <p className="mt-2 text-navy-400 max-w-md">
                      We&apos;ve received your message and will get back to you within
                      one business day. We look forward to discussing how private AI
                      can help your organization.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-navy-200 mb-2"
                        >
                          Full Name *
                        </label>
                        <input
                          id="name"
                          type="text"
                          {...register('name', { required: 'Name is required' })}
                          className="w-full rounded-lg border border-white/10 bg-navy-800/50 px-4 py-3 text-white placeholder:text-navy-500 focus:border-accent-500 focus:outline-none focus:ring-1 focus:ring-accent-500"
                          placeholder="John Smith"
                        />
                        {errors.name && (
                          <p className="mt-1 text-sm text-red-400">
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-navy-200 mb-2"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          type="email"
                          {...register('email', {
                            required: 'Email is required',
                            pattern: {
                              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                              message: 'Please enter a valid email',
                            },
                          })}
                          className="w-full rounded-lg border border-white/10 bg-navy-800/50 px-4 py-3 text-white placeholder:text-navy-500 focus:border-accent-500 focus:outline-none focus:ring-1 focus:ring-accent-500"
                          placeholder="john@company.com"
                        />
                        {errors.email && (
                          <p className="mt-1 text-sm text-red-400">
                            {errors.email.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="company"
                          className="block text-sm font-medium text-navy-200 mb-2"
                        >
                          Company *
                        </label>
                        <input
                          id="company"
                          type="text"
                          {...register('company', {
                            required: 'Company is required',
                          })}
                          className="w-full rounded-lg border border-white/10 bg-navy-800/50 px-4 py-3 text-white placeholder:text-navy-500 focus:border-accent-500 focus:outline-none focus:ring-1 focus:ring-accent-500"
                          placeholder="Acme Corp"
                        />
                        {errors.company && (
                          <p className="mt-1 text-sm text-red-400">
                            {errors.company.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="industry"
                          className="block text-sm font-medium text-navy-200 mb-2"
                        >
                          Industry
                        </label>
                        <select
                          id="industry"
                          {...register('industry')}
                          className="w-full rounded-lg border border-white/10 bg-navy-800/50 px-4 py-3 text-white focus:border-accent-500 focus:outline-none focus:ring-1 focus:ring-accent-500"
                        >
                          <option value="">Select your industry</option>
                          <option value="healthcare">Healthcare</option>
                          <option value="finance">Finance</option>
                          <option value="legal">Legal</option>
                          <option value="government">Government</option>
                          <option value="technology">Technology</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-navy-200 mb-2"
                      >
                        Message *
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        {...register('message', {
                          required: 'Message is required',
                        })}
                        className="w-full rounded-lg border border-white/10 bg-navy-800/50 px-4 py-3 text-white placeholder:text-navy-500 focus:border-accent-500 focus:outline-none focus:ring-1 focus:ring-accent-500 resize-none"
                        placeholder="Tell us about your project, data requirements, and timeline..."
                      />
                      {errors.message && (
                        <p className="mt-1 text-sm text-red-400">
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    <Button type="submit" size="lg" className="w-full sm:w-auto">
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </Button>
                  </form>
                )}
              </div>
            </AnimatedSection>

            {/* Contact Info */}
            <AnimatedSection className="lg:col-span-2" delay={0.2}>
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Contact Information
                  </h3>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-3 text-navy-300">
                      <Mail className="h-5 w-5 text-accent-500" />
                      contact@privateai.consulting
                    </li>
                    <li className="flex items-center gap-3 text-navy-300">
                      <Phone className="h-5 w-5 text-accent-500" />
                      (555) 987-6543
                    </li>
                    <li className="flex items-start gap-3 text-navy-300">
                      <MapPin className="h-5 w-5 mt-0.5 text-accent-500" />
                      <span>
                        San Francisco, CA
                        <br />
                        United States
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-white/5 bg-navy-900/50 p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Prefer to Schedule Directly?
                  </h3>
                  <p className="text-sm text-navy-400 mb-4">
                    Book a 30-minute consultation to discuss your private AI
                    requirements with one of our experts.
                  </p>
                  <Button href="/contact" variant="secondary" size="sm">
                    Book a Consultation
                  </Button>
                </div>

                <div className="rounded-xl border border-white/5 bg-navy-900/50 p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Response Time
                  </h3>
                  <p className="text-sm text-navy-400">
                    We typically respond within one business day. For urgent
                    deployment needs, please mention it in your message and we&apos;ll
                    prioritize accordingly.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>
    </>
  );
}
