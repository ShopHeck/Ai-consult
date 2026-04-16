import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = 'center',
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-12 lg:mb-16',
        align === 'center' && 'text-center',
        className
      )}
    >
      <h2
        className={cn(
          'text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl',
          light ? 'text-navy-900' : 'text-white'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 max-w-2xl text-lg',
            align === 'center' && 'mx-auto',
            light ? 'text-navy-600' : 'text-navy-400'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
