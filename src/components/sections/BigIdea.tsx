import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BIG_IDEA_COLUMNS } from '../../data/content';
import { KeyGlyph } from '../ui/KeyGlyph';

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS =
  'Most people chase the next big idea. The smartest wealth is often hiding in plain sight.'.split(
    ' '
  );

export function BigIdea() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsContainerRef = useRef<HTMLHeadingElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !wordsContainerRef.current) return;

    // Word-by-word scrubbed opacity reveal synced to scroll
    const ctx = gsap.context(() => {
      const words = wordsContainerRef.current?.querySelectorAll('.big-idea-word');
      if (!words || words.length === 0) return;

      gsap.fromTo(
        words,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: {
            trigger: wordsContainerRef.current,
            start: 'top 82%',
            end: 'bottom 48%',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="relative bg-white text-ink py-24 sm:py-32 lg:py-36 rounded-t-[40px] -mt-6 z-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
          <div className="flex items-center gap-2.5 text-evergreen mb-7">
            <KeyGlyph className="w-5 h-5" strokeWidth={1.5} />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-evergreen/80">
              The Big Idea
            </span>
          </div>

          <h2
            ref={wordsContainerRef}
            className="text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.032em] leading-[1.09] max-w-[22ch] text-ink"
            style={{ textWrap: 'balance' }}
          >
            {STATEMENT_WORDS.map((word, idx) => {
              const isEmphasis = word === 'smartest' || word === 'plain' || word === 'sight.';
              return (
                <span
                  key={`${word}-${idx}`}
                  className={`big-idea-word inline-block mr-[0.26em] ${
                    isEmphasis ? 'font-serif italic font-normal text-evergreen' : ''
                  }`}
                >
                  {word}
                </span>
              );
            })}
          </h2>
        </div>

        {/* Three evenly spaced columns with hairline dividers */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-stone">
          {BIG_IDEA_COLUMNS.map((col, idx) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`py-9 md:py-12 flex flex-col justify-between ${
                idx < 2 ? 'border-b md:border-b-0 md:border-r border-stone' : ''
              } ${idx === 0 ? 'md:pr-10' : idx === 1 ? 'md:px-10' : 'md:pl-10'}`}
            >
              <div>
                <div className="font-mono text-[11px] tracking-[0.14em] text-evergreen/60 mb-4 tabular-nums">
                  {col.index}
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-ink mb-3">
                  {col.title}
                </h3>
                <p className="text-[15px] leading-[1.68] text-ink/72">{col.body}</p>
              </div>
              <div className="mt-8 h-px w-10 bg-amber" aria-hidden="true" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
