import { DISCLAIMER_TEXT } from '../../data/content';

interface DisclaimerProps {
  tone?: 'light' | 'dark';
  className?: string;
  compact?: boolean;
}

export function Disclaimer({ tone = 'light', className = '', compact = false }: DisclaimerProps) {
  return (
    <p
      className={`font-mono ${compact ? 'text-[11px]' : 'text-xs'} leading-relaxed tracking-wide ${
        tone === 'dark' ? 'text-sage/70' : 'text-evergreen/65'
      } ${className}`}
    >
      {DISCLAIMER_TEXT}
    </p>
  );
}
