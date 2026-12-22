import React from 'react';

interface MarqueeProps {
  children: React.ReactNode;
  reverse?: boolean;
  className?: string;
  gapClass?: string;
}

export function Marquee({
  children,
  reverse = false,
  className = '',
  gapClass = 'gap-12',
}: MarqueeProps) {
  return (
    <div
      className={`marquee-wrapper overflow-hidden relative w-full [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] ${className}`}
    >
      <div className={`${reverse ? 'marquee-track-reverse' : 'marquee-track'} flex items-center`}>
        <div className={`flex items-center shrink-0 pr-12 ${gapClass}`}>{children}</div>
        <div className={`flex items-center shrink-0 pr-12 ${gapClass}`} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
