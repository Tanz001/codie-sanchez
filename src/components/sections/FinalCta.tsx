import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { KeyGlyph } from '../ui/KeyGlyph';
import { MagneticButton } from '../ui/MagneticButton';
import { LINKS } from '../../data/content';

gsap.registerPlugin(ScrollTrigger);

export function FinalCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const keyRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !keyRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Gentle scroll-linked rotation on background key glyph
      gsap.fromTo(
        keyRef.current,
        { rotate: -8 },
        {
          rotate: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="final-cta"
      ref={sectionRef}
      className="relative bg-ink text-ivory py-28 sm:py-36 lg:py-44 rounded-t-[40px] -mt-6 z-20 overflow-hidden dark-grain"
    >
      {/* Breathing soft evergreen radial glow */}
      <motion.div
        animate={prefersReduced ? undefined : { scale: [1, 1.08, 1], opacity: [0.45, 0.65, 0.45] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[520px] rounded-full bg-evergreen blur-[140px]"
        aria-hidden="true"
      />

      {/* Concentric circles + Key glyph subtle background motif */}
      <svg
        viewBox="0 0 800 800"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[660px] h-[660px] sm:w-[820px] sm:h-[820px] text-sage/[0.08]"
        aria-hidden="true"
      >
        <circle cx="400" cy="400" r="180" stroke="currentColor" strokeWidth="1" fill="none" />
        <circle cx="400" cy="400" r="280" stroke="currentColor" strokeWidth="1" fill="none" />
        <circle cx="400" cy="400" r="380" stroke="currentColor" strokeWidth="1" fill="none" />
      </svg>

      <div
        ref={keyRef}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-sage/[0.06]"
        aria-hidden="true"
      >
        <KeyGlyph className="w-64 h-64 sm:w-80 sm:h-80" strokeWidth={0.9} />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-sage/85 mb-6">
          <KeyGlyph className="w-4 h-4 text-amber" strokeWidth={1.6} />
          <span>Own or Be Owned</span>
        </div>

        <h2
          className="text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.035em] leading-[1.02] text-ivory"
          style={{ textWrap: 'balance' }}
        >
          Stop being owned. <span className="text-amber font-serif italic font-normal">Start owning.</span>
        </h2>

        <p className="mt-6 text-base sm:text-xl text-sage/88 max-w-[44ch] mx-auto leading-relaxed">
          Build a business so good it doesn’t need you.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            href={LINKS.bookPrimary}
            cursorLabel="Open"
            className="px-7 py-4 rounded-full bg-amber text-ink text-sm font-semibold shadow-[0_14px_34px_-10px_rgba(232,163,23,0.55)] hover:brightness-95"
          >
            <span>Get Own or Be Owned</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>

          <MagneticButton
            href={LINKS.newsletter}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-4 rounded-full border border-sage/35 text-ivory text-sm font-semibold hover:bg-white/10"
          >
            Join the Free Newsletter
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
