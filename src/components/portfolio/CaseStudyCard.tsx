import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { CaseStudy } from '@/types';

interface CaseStudyCardProps {
  study: CaseStudy;
}

export default function CaseStudyCard({ study }: CaseStudyCardProps) {
  return (
    <Link
      href={`/portfolio/${study.slug}`}
      className="group block overflow-hidden rounded-xl border border-white/5 bg-navy-900/50 transition-all hover:border-accent-500/20 hover:bg-navy-800/50"
    >
      {/* Image placeholder */}
      <div className="aspect-video bg-gradient-to-br from-navy-800 to-navy-700 flex items-center justify-center">
        <span className="text-4xl font-bold text-navy-600/50 uppercase">
          {study.industry}
        </span>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <Badge industry={study.industry} />
          <span className="text-xs text-navy-500">{study.duration}</span>
        </div>
        <h3 className="text-lg font-semibold text-white group-hover:text-accent-400 transition-colors">
          {study.title}
        </h3>
        <p className="mt-2 text-sm text-navy-400 line-clamp-2">
          {study.summary}
        </p>
        <span className="mt-4 inline-flex items-center text-sm font-medium text-accent-400 transition-colors group-hover:text-accent-300">
          Read Case Study
          <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
