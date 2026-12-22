import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MagneticButton } from '../ui/MagneticButton';
import { ImageSlot } from '../ui/ImageSlot';
import { Marquee } from '../ui/Marquee';
import { CountUp } from '../ui/CountUp';
import { VerifyTag } from '../ui/VerifyTag';
import { FEATURED_IN_LOGOS, LINKS } from '../../data/content';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !portraitWrapRef.current || !sectionRef.current) return;

    // Gentle scroll parallax capped at 36px on the portrait container
    const ctx = gsap.context(() => {
      gsap.to(portraitWrapRef.current, {
        y: 34,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const easeOut = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative bg-ivory text-ink pt-28 sm:pt-32 lg:pt-36 pb-12 overflow-hidden"
    >
      {/* Faint concentric circle architectural motif */}
      <svg
        viewBox="0 0 800 800"
        className="pointer-events-none absolute -top-20 -right-40 w-[680px] h-[680px] lg:w-[860px] lg:h-[860px] text-evergreen/[0.06]"
        aria-hidden="true"
      >
        <circle cx="400" cy="400" r="140" stroke="currentColor" strokeWidth="1" fill="none" />
        <circle cx="400" cy="400" r="230" stroke="currentColor" strokeWidth="1" fill="none" />
        <circle cx="400" cy="400" r="320" stroke="currentColor" strokeWidth="1" fill="none" />
        <circle cx="400" cy="400" r="395" stroke="currentColor" strokeWidth="1" fill="none" />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.6, ease: easeOut }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-evergreen/80"
            >
              <span>NYT Bestselling Author</span>
              <span aria-hidden="true" className="text-amber">
                ·
              </span>
              <span>Founder, Contrarian Thinking</span>
            </motion.div>

            <h1 className="hero-headline text-ink">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={ready ? { y: '0%' } : { y: '105%' }}
                  transition={{ duration: 0.85, delay: 0.08, ease: easeOut }}
                >
                  <span className="text-evergreen">Own</span> the business.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={ready ? { y: '0%' } : { y: '105%' }}
                  transition={{ duration: 0.85, delay: 0.18, ease: easeOut }}
                >
                  <span className="text-evergreen">Own</span>{' '}
                  <span className="relative inline-block">
                    your time.
                    <svg
                      viewBox="0 0 280 14"
                      fill="none"
                      preserveAspectRatio="none"
                      className="absolute left-0 -bottom-1 w-full h-2.5 sm:h-3 pointer-events-none"
                      aria-hidden="true"
                    >
                      <motion.path
                        d="M2 10.5C68 3.5 184 2 278 8.5"
                        stroke="#E8A317"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={ready ? { pathLength: 1 } : { pathLength: 0 }}
                        transition={{ duration: 0.85, delay: 0.55, ease: easeOut }}
                      />
                    </svg>
                  </span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.8, delay: 0.28, ease: easeOut }}
              className="text-base sm:text-lg leading-[1.65] text-ink/75 max-w-[54ch]"
            >
              I buy and build the businesses everyone overlooks. Through books, media and
              education, I show everyday people how to become owners, and how to build companies
              that don’t need them.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.75, delay: 0.36, ease: easeOut }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <MagneticButton
                href={LINKS.bookPrimary}
                cursorLabel="Open"
                className="px-6 py-3.5 rounded-full bg-amber text-ink text-sm font-semibold shadow-[0_10px_24px_-10px_rgba(232,163,23,0.65)] hover:brightness-95"
              >
                <span>Get Own or Be Owned</span>
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                href={LINKS.newsletter}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full border border-evergreen/25 bg-white/70 text-evergreen text-sm font-semibold hover:bg-white hover:border-evergreen/55"
              >
                Join the Free Newsletter
              </MagneticButton>
            </motion.div>

            {/* Trust row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.7, delay: 0.45, ease: easeOut }}
              className="flex flex-wrap items-center gap-3.5 pt-3 border-t border-stone/90 max-w-md"
            >
              <div className="flex -space-x-2" aria-hidden="true">
                {['CS', 'MS', 'OA', 'CT'].map((initials, idx) => (
                  <span
                    key={initials}
                    className={`w-8 h-8 rounded-full border-2 border-ivory flex items-center justify-center font-mono text-[10px] font-medium ${
                      idx % 2 === 0 ? 'bg-evergreen text-ivory' : 'bg-sage text-ink'
                    }`}
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <div className="text-sm text-ink/75 flex flex-wrap items-center gap-2">
                <span>Read and watched by millions</span>
                <VerifyTag label="verify" />
              </div>
            </motion.div>
          </div>

          {/* Right Column: Portrait Slot + Floating Glass Cards */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div ref={portraitWrapRef} className="relative w-full max-w-[430px]">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.95, delay: 0.2, ease: easeOut }}
                className="rounded-3xl overflow-hidden shadow-[0_32px_64px_-24px_rgba(14,21,18,0.28)] border border-stone"
                data-cursor="View"
              >
                <ImageSlot
                  variant="portrait"
                  label="Replace: portrait"
                  sublabel="Codie Sanchez · Austin, Texas (placeholder)"
                  className="aspect-[4/5] w-full"
                />
              </motion.div>

              {/* Floating Card 1: Mini Owner Score Dial */}
              <motion.div
                initial={{ opacity: 0, y: 24, x: -12 }}
                animate={
                  ready
                    ? {
                        opacity: 1,
                        y: [0, -6, 0],
                        x: 0,
                      }
                    : { opacity: 0, y: 24, x: -12 }
                }
                transition={{
                  opacity: { duration: 0.7, delay: 0.55 },
                  x: { duration: 0.7, delay: 0.55, ease: easeOut },
                  y: {
                    duration: 5.5,
                    delay: 1.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
                className="hidden sm:flex items-center gap-3.5 absolute -left-8 bottom-12 bg-white/92 backdrop-blur-md border border-stone rounded-2xl p-3.5 shadow-[0_18px_38px_-14px_rgba(14,21,18,0.22)]"
              >
                <div className="relative w-12 h-12 shrink-0">
                  <svg viewBox="0 0 48 48" className="w-12 h-12 -rotate-90" aria-hidden="true">
                    <circle
                      cx="24"
                      cy="24"
                      r="19"
                      fill="none"
                      stroke="#E7E3DA"
                      strokeWidth="4"
                    />
                    <motion.circle
                      cx="24"
                      cy="24"
                      r="19"
                      fill="none"
                      stroke="#0F3D32"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 19}
                      initial={{ strokeDashoffset: 2 * Math.PI * 19 }}
                      animate={
                        ready
                          ? { strokeDashoffset: 2 * Math.PI * 19 * (1 - 0.82) }
                          : { strokeDashoffset: 2 * Math.PI * 19 }
                      }
                      transition={{ duration: 1.4, delay: 0.7, ease: easeOut }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-ink tabular-nums">
                    {ready ? <CountUp end={82} duration={1300} triggerOnView={false} /> : 0}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-ink">Owner Score</div>
                  <div className="font-mono text-[10px] text-ink/55 uppercase tracking-[0.06em]">
                    illustrative
                  </div>
                </div>
              </motion.div>

              {/* Floating Card 2: Mini Cash Flow Sparkline */}
              <motion.div
                initial={{ opacity: 0, y: -18, x: 10 }}
                animate={
                  ready
                    ? {
                        opacity: 1,
                        y: [0, 5, 0],
                        x: 0,
                      }
                    : { opacity: 0, y: -18, x: 10 }
                }
                transition={{
                  opacity: { duration: 0.7, delay: 0.65 },
                  x: { duration: 0.7, delay: 0.65, ease: easeOut },
                  y: {
                    duration: 6.2,
                    delay: 1.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
                className="hidden sm:block absolute -right-4 top-12 bg-white/92 backdrop-blur-md border border-stone rounded-2xl p-3.5 w-44 shadow-[0_18px_38px_-14px_rgba(14,21,18,0.22)]"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-semibold text-ink">Cash flow</span>
                  <span className="font-mono text-[10px] text-evergreen font-medium">Steady</span>
                </div>
                <svg viewBox="0 0 140 36" fill="none" className="w-full h-9" aria-hidden="true">
                  <motion.path
                    d="M2 30L22 26L44 27L66 19L88 21L112 12L138 6"
                    stroke="#0F3D32"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={ready ? { pathLength: 1 } : { pathLength: 0 }}
                    transition={{ duration: 1.3, delay: 0.8, ease: easeOut }}
                  />
                  <motion.circle
                    cx="138"
                    cy="6"
                    r="3"
                    fill="#E8A317"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                    transition={{ duration: 0.3, delay: 1.9 }}
                  />
                </svg>
                <div className="font-mono text-[10px] text-ink/55 uppercase tracking-[0.06em] mt-1">
                  illustrative
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Featured-In Marquee */}
        <div className="mt-16 sm:mt-20 pt-7 border-t border-stone">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/60">
                As featured in
              </span>
              <VerifyTag label="replace logos" />
            </div>
            <Marquee gapClass="gap-14">
              {FEATURED_IN_LOGOS.map((logo) => (
                <span
                  key={logo.name}
                  className={`text-ink/55 hover:text-evergreen transition-colors whitespace-nowrap select-none ${logo.style}`}
                >
                  {logo.name}
                </span>
              ))}
            </Marquee>
          </div>
        </div>
      </div>
    </section>
  );
}
