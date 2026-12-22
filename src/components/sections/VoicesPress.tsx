import { motion } from 'framer-motion';
import {
  MEDIA_MARQUEE_ROW_1,
  MEDIA_MARQUEE_ROW_2,
  VOICE_CARDS,
} from '../../data/content';
import { Marquee } from '../ui/Marquee';
import { VerifyTag } from '../ui/VerifyTag';

export function VoicesPress() {
  return (
    <section
      id="press"
      className="relative bg-white text-ink py-24 sm:py-32 rounded-t-[40px] -mt-6 z-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-evergreen/75">
                Voices &amp; Press
              </span>
              <VerifyTag label="replace placeholders" />
            </div>
            <h2 className="section-headline text-ink">In the conversation.</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mb-16">
          {/* Large Serif Pull-Quote Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 rounded-[24px] bg-ivory border border-stone p-8 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-evergreen/70 mb-6">
                Featured Quote Slot
              </div>
              <blockquote className="font-serif italic text-2xl sm:text-3xl leading-[1.3] text-ink">
                “Replace with verified quote and permission from a featured founder, reader, or
                publication speaking about ownership and systems.”
              </blockquote>
            </div>
            <div className="mt-8 pt-5 border-t border-stone flex items-center justify-between gap-2">
              <div>
                <div className="text-sm font-semibold text-ink">Verified Attribution Slot</div>
                <div className="text-xs text-ink/55">Title · Organization</div>
              </div>
              <VerifyTag label="replace" />
            </div>
          </motion.div>

          {/* Grid of 4 Placeholder Quote Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {VOICE_CARDS.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-2xl border border-stone bg-white p-6 flex flex-col justify-between hover:border-evergreen/25 transition-colors"
              >
                <p className="text-sm leading-[1.68] text-ink/75">{card.quote}</p>
                <div className="mt-5 pt-4 border-t border-stone/70 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold text-ink">{card.name}</div>
                    <div className="text-[11px] text-ink/55">{card.role}</div>
                  </div>
                  <VerifyTag label="slot" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Two-Row Podcast & Media Marquee */}
        <div className="space-y-4 pt-6 border-t border-stone">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/55">
              Podcasts &amp; Media Mentions
            </span>
            <VerifyTag label="verify appearances" />
          </div>
          <Marquee gapClass="gap-10">
            {MEDIA_MARQUEE_ROW_1.map((name) => (
              <span
                key={name}
                className="text-lg sm:text-xl font-medium tracking-tight text-ink/55 hover:text-evergreen transition-colors whitespace-nowrap"
              >
                {name}
              </span>
            ))}
          </Marquee>
          <Marquee reverse gapClass="gap-10">
            {MEDIA_MARQUEE_ROW_2.map((name) => (
              <span
                key={name}
                className="font-serif italic text-lg sm:text-xl text-ink/50 hover:text-evergreen transition-colors whitespace-nowrap"
              >
                {name}
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
