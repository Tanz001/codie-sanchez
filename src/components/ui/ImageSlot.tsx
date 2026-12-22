import { KeyGlyph } from './KeyGlyph';

interface ImageSlotProps {
  label: string;
  sublabel?: string;
  variant?: 'portrait' | 'book-primary' | 'book-secondary';
  className?: string;
  title?: string;
  subtitle?: string;
  author?: string;
}

export function ImageSlot({
  label,
  sublabel,
  variant = 'portrait',
  className = '',
  title,
  subtitle,
  author = 'CODIE SANCHEZ',
}: ImageSlotProps) {
  if (variant === 'book-primary' || variant === 'book-secondary') {
    const isPrimary = variant === 'book-primary';
    return (
      <div
        className={`relative overflow-hidden flex flex-col justify-between p-7 select-none ${
          isPrimary
            ? 'bg-gradient-to-br from-[#134c3e] via-evergreen to-ink text-white border border-sage/25'
            : 'bg-gradient-to-br from-ivory via-[#ebe7dd] to-stone text-evergreen border border-evergreen/15'
        } ${className}`}
      >
        {/* Subtle linen spine groove */}
        <div
          className={`absolute left-4 top-0 bottom-0 w-px ${
            isPrimary ? 'bg-white/12' : 'bg-evergreen/12'
          }`}
          aria-hidden="true"
        />
        {/* Decorative architectural circle */}
        <svg
          viewBox="0 0 240 240"
          className="absolute -right-14 -bottom-14 w-64 h-64 opacity-15 pointer-events-none"
          aria-hidden="true"
        >
          <circle
            cx="120"
            cy="120"
            r="96"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
          />
          <circle
            cx="120"
            cy="120"
            r="68"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
          />
          <circle
            cx="120"
            cy="120"
            r="40"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
          />
        </svg>

        <div className="relative z-10 pl-3 flex items-center justify-between gap-2">
          <span
            className={`font-mono text-[10px] tracking-[0.18em] uppercase ${
              isPrimary ? 'text-amber' : 'text-evergreen/75'
            }`}
          >
            {author}
          </span>
          <KeyGlyph
            className={`w-5 h-5 ${isPrimary ? 'text-sage' : 'text-evergreen/70'}`}
            strokeWidth={1.5}
          />
        </div>

        <div className="relative z-10 pl-3 my-auto py-6">
          {!isPrimary && (
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-alert-clay mb-3">
              Instant NYT Bestseller
            </div>
          )}
          <div
            className={`font-semibold tracking-[-0.035em] leading-[0.95] ${
              isPrimary ? 'text-3xl sm:text-4xl text-white' : 'text-2xl sm:text-3xl text-ink'
            }`}
          >
            {title}
          </div>
          {subtitle && (
            <p
              className={`mt-4 text-xs sm:text-sm leading-relaxed max-w-[20ch] ${
                isPrimary ? 'text-sage' : 'text-evergreen/80'
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>

        <div className="relative z-10 pl-3 pt-4 border-t border-current/15 flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.1em] uppercase opacity-75">
            {label}
          </span>
          <span className="font-mono text-[10px] opacity-60">
            {isPrimary ? '2026' : '2024'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#174b3e] via-evergreen to-[#0b2620] text-ivory flex flex-col justify-between ${className}`}
    >
      {/* Duotone architectural portrait silhouette geometry */}
      <svg
        viewBox="0 0 400 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="duotoneLight" cx="50%" cy="32%" r="60%">
            <stop offset="0%" stopColor="#A9BFB3" stopOpacity="0.32" />
            <stop offset="60%" stopColor="#1B5A48" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0E1512" stopOpacity="0.6" />
          </radialGradient>
        </defs>
        <rect width="400" height="500" fill="url(#duotoneLight)" />
        {/* Fine architectural grid lines */}
        <line x1="80" y1="0" x2="80" y2="500" stroke="#A9BFB3" strokeOpacity="0.09" strokeWidth="1" />
        <line x1="320" y1="0" x2="320" y2="500" stroke="#A9BFB3" strokeOpacity="0.09" strokeWidth="1" />
        <line x1="0" y1="140" x2="400" y2="140" stroke="#A9BFB3" strokeOpacity="0.09" strokeWidth="1" />
        <line x1="0" y1="360" x2="400" y2="360" stroke="#A9BFB3" strokeOpacity="0.09" strokeWidth="1" />
        {/* Abstract doorway / portrait frame motif */}
        <path
          d="M112 500V220C112 171.399 151.399 132 200 132C248.601 132 288 171.399 288 220V500"
          stroke="#A9BFB3"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <circle cx="200" cy="222" r="46" stroke="#E8A317" strokeOpacity="0.4" strokeWidth="1" />
        <path
          d="M140 500C140 420 165 360 200 360C235 360 260 420 260 500"
          fill="#0E1512"
          fillOpacity="0.38"
        />
        <circle cx="200" cy="272" r="56" fill="#0E1512" fillOpacity="0.28" />
        {/* Subtle crosshairs */}
        <path d="M194 222H206M200 216V228" stroke="#E8A317" strokeOpacity="0.55" strokeWidth="1" />
      </svg>

      {/* Top quiet framing */}
      <div className="relative z-10 flex items-center justify-between p-6 text-sage/75">
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase">{label}</span>
        <KeyGlyph className="w-4 h-4 text-amber/80" strokeWidth={1.5} />
      </div>

      {/* Bottom scrim with caption */}
      <div className="relative z-10 p-6 pt-16 bg-gradient-to-t from-ink/75 via-ink/25 to-transparent">
        <div className="font-mono text-[11px] tracking-[0.06em] text-ivory/90">
          {sublabel ?? 'Editorial portrait slot · Evergreen duotone treatment'}
        </div>
      </div>
    </div>
  );
}
