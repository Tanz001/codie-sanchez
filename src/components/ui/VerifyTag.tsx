interface VerifyTagProps {
  label?: string;
  tone?: 'light' | 'dark';
  className?: string;
}

export function VerifyTag({ label = 'verify', tone = 'light', className = '' }: VerifyTagProps) {
  return (
    <span
      className={`inline-block font-mono text-[10px] tracking-[0.06em] uppercase align-middle px-1.5 py-0.5 rounded ${
        tone === 'dark'
          ? 'text-sage/85 bg-white/8 border border-white/12'
          : 'text-evergreen/75 bg-stone/70 border border-stone'
      } ${className}`}
    >
      {label}
    </span>
  );
}
