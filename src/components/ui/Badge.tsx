import { cn } from '@/lib/utils';
import { Industry } from '@/types';

const industryColors: Record<Industry, string> = {
  healthcare: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  finance: 'bg-accent-500/10 text-accent-400 border-accent-500/20',
  legal: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  government: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  technology: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
};

interface BadgeProps {
  industry: Industry;
  className?: string;
}

export default function Badge({ industry, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium capitalize',
        industryColors[industry],
        className
      )}
    >
      {industry}
    </span>
  );
}
