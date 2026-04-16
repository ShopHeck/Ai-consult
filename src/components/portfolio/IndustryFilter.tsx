'use client';

import { cn } from '@/lib/utils';
import { Industry } from '@/types';

interface IndustryFilterProps {
  selected: string;
  onSelect: (industry: string) => void;
}

const filters: { label: string; value: string }[] = [
  { label: 'All', value: 'all' },
  { label: 'Healthcare', value: 'healthcare' },
  { label: 'Finance', value: 'finance' },
  { label: 'Legal', value: 'legal' },
  { label: 'Government', value: 'government' },
];

export default function IndustryFilter({ selected, onSelect }: IndustryFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-8">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onSelect(filter.value)}
          className={cn(
            'rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer',
            selected === filter.value
              ? 'bg-accent-500 text-white'
              : 'border border-white/10 text-navy-300 hover:border-accent-500/30 hover:text-white'
          )}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
