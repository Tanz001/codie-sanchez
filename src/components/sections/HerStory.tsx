import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Minus } from 'lucide-react';
import { TIMELINE_ITEMS } from '../../data/content';
import { ImageSlot } from '../ui/ImageSlot';
import { VerifyTag } from '../ui/VerifyTag';

gsap.registerPlugin(ScrollTrigger);

export function HerStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string>(TIMELINE_ITEMS[0].id);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Draw evergreen vertical timeline progress line synced to scroll
      if (lineFillRef.current) {
        gsap.fromTo(
          lineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 55%',
              end: 'bottom 70%',
              scrub: true,
            },
          }
        );
      }

      // Gentle vertical parallax on sticky portrait
      if (portraitRef.current) {
        gsap.to(portraitRef.current, {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative bg-white text-ink py-24 sm:py-32 rounded-t-[40px] -mt-6 z-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-evergreen/75">
                Background · Austin, Texas
              </span>
              <VerifyTag label="verify dates" />
            </div>

            <h2 className="section-headline text-ink">
              From Wall Street to{' '}
              <span className="font-serif italic font-normal text-evergreen">Main Street.</span>
            </h2>

            <p className="text-base leading-[1.68] text-ink/72 max-w-[44ch]">
              After climbing the corporate finance ladder, Codie realized titles don’t guarantee
              control over your own days. She began buying overlooked businesses—and built a media
              and education platform to help others do the same.
            </p>

            <div ref={portraitRef} className="pt-2">
              <div className="rounded-3xl overflow-hidden border border-stone shadow-[0_24px_50px_-20px_rgba(14,21,18,0.2)] max-w-[340px]">
                <ImageSlot
                  variant="portrait"
                  label="Replace: portrait"
                  sublabel="Editorial portrait · Story section (placeholder)"
                  className="aspect-[4/5] w-full"
                />
              </div>
              <p className="mt-3 font-mono text-[10px] text-ink/55 leading-relaxed max-w-[38ch]">
                MBA, Georgetown · Master’s, ESADE &amp; FGV · BA, Arizona State · RFK Journalism Award
              </p>
            </div>
          </div>

          {/* Right Vertical Timeline */}
          <div className="lg:col-span-7 relative pl-8 sm:pl-11">
            {/* Static stone track */}
            <div
              className="absolute left-2.5 sm:left-3 top-2 bottom-2 w-[2px] bg-stone"
              aria-hidden="true"
            />
            {/* Scroll-drawn evergreen line */}
            <div
              ref={lineFillRef}
              className="absolute left-2.5 sm:left-3 top-2 bottom-2 w-[2px] bg-evergreen origin-top"
              aria-hidden="true"
            />

            <div className="space-y-4">
              {TIMELINE_ITEMS.map((item) => {
                const isOpen = expandedId === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="relative"
                  >
                    {/* Amber Node */}
                    <span
                      className={`absolute -left-[29px] sm:-left-[35px] top-6 w-3.5 h-3.5 rounded-full border-2 border-white transition-all duration-300 ${
                        isOpen
                          ? 'bg-amber scale-125 shadow-[0_0_0_4px_rgba(232,163,23,0.22)]'
                          : 'bg-evergreen'
                      }`}
                      aria-hidden="true"
                    />

                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      className={`w-full text-left rounded-2xl border p-5 sm:p-6 transition-all duration-250 ${
                        isOpen
                          ? 'bg-ivory border-evergreen/25 shadow-[0_12px_30px_-16px_rgba(15,61,50,0.16)]'
                          : 'bg-white border-stone hover:border-evergreen/25'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-evergreen font-medium">
                              {item.date}
                            </span>
                            {item.verify && <VerifyTag label={item.verify} />}
                          </div>
                          <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-ink">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-ink/60">{item.subtitle}</p>
                        </div>

                        <span className="w-8 h-8 rounded-full border border-stone bg-white flex items-center justify-center text-evergreen shrink-0 mt-1">
                          {isOpen ? (
                            <Minus className="w-3.5 h-3.5" />
                          ) : (
                            <Plus className="w-3.5 h-3.5" />
                          )}
                        </span>
                      </div>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pt-4 mt-4 border-t border-stone/80 text-sm leading-[1.7] text-ink/78">
                              {item.detail}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
