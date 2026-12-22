import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/content';
import { VerifyTag } from '../ui/VerifyTag';

interface FaqProps {
  onOpenContact: () => void;
}

export function Faq({ onOpenContact }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="relative bg-ivory text-ink py-24 sm:py-32 rounded-t-[40px] -mt-6 z-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Heading */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-evergreen/75">
                FAQ
              </span>
              <VerifyTag label="update with real info" />
            </div>
            <h2 className="section-headline text-ink">Questions, answered.</h2>
            <p className="text-sm sm:text-base leading-relaxed text-ink/70 max-w-[32ch]">
              Straight answers without hype or investment promises. Need something specific for
              press or speaking?
            </p>
            <button
              type="button"
              onClick={onOpenContact}
              className="link-underline text-sm font-semibold text-evergreen hover:text-deep-moss"
            >
              Contact the team
            </button>
          </div>

          {/* Right Animated Accordion */}
          <div className="lg:col-span-8 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-colors duration-250 overflow-hidden ${
                    isOpen ? 'bg-stone/55 border-evergreen/20' : 'bg-white border-stone'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-base sm:text-lg font-semibold tracking-tight text-ink">
                      {item.q}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-evergreen text-ivory'
                          : 'bg-ivory border border-stone text-evergreen'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-1 text-[15px] leading-[1.7] text-ink/76 max-w-[66ch]">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
