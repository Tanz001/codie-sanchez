import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SPEAKING_TRACKS } from '../../data/content';
import { MagneticButton } from '../ui/MagneticButton';

interface SpeakingProps {
  onOpenModal: (topic: string) => void;
}

export function Speaking({ onOpenModal }: SpeakingProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="speaking"
      className="relative bg-ink text-ivory py-24 sm:py-32 rounded-t-[40px] -mt-6 z-20 dark-grain editorial-grid-dark"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber mb-3">
              Speaking &amp; Partnerships
            </div>
            <h2 className="section-headline text-ivory">
              Bring plainspoken ownership to your room.
            </h2>
          </div>
          <MagneticButton
            onClick={() => onOpenModal('Keynotes')}
            className="px-6 py-3.5 rounded-full bg-amber text-ink text-sm font-semibold hover:brightness-95 self-start md:self-auto"
          >
            <span>Get in touch</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/12">
          {SPEAKING_TRACKS.map((track, idx) => {
            const isHovered = hoveredId === track.id;
            return (
              <div
                key={track.id}
                onMouseEnter={() => setHoveredId(track.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(track.id)}
                onBlur={() => setHoveredId(null)}
                className={`py-10 flex flex-col justify-between transition-colors ${
                  idx < 2 ? 'border-b md:border-b-0 md:border-r border-white/12' : ''
                } ${idx === 0 ? 'md:pr-10' : idx === 1 ? 'md:px-10' : 'md:pl-10'}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs text-amber">{track.index}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-sage/65">
                      {track.bestFor}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ivory">
                    {track.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.68] text-sage/85">{track.summary}</p>

                  <AnimatePresence initial={false}>
                    <motion.div
                      animate={{ opacity: isHovered ? 1 : 0.72 }}
                      transition={{ duration: 0.25 }}
                      className="mt-4 pt-4 border-t border-white/10"
                    >
                      <p className="text-sm leading-relaxed text-ivory/80">{track.detail}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onOpenModal(track.title)}
                    className="link-underline inline-flex items-center gap-1.5 text-sm font-medium text-amber"
                  >
                    <span>Inquire about {track.title.toLowerCase()}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
