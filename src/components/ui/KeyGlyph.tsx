interface KeyGlyphProps {
  className?: string;
  strokeWidth?: number;
  animateDraw?: boolean;
}

export function KeyGlyph({ className = 'w-6 h-6', strokeWidth = 1.5 }: KeyGlyphProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Minimal geometric keyhole / arched doorway symbolizing ownership & freedom */}
      <path
        d="M8 31V15C8 9.477 12.477 5 18 5C23.523 5 28 9.477 28 15V31"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="18"
        cy="15.5"
        r="3.25"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M18 18.75V26"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M18 23.25H21.25"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M5 31H31"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}
