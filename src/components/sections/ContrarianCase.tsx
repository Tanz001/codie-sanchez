import { useEffect, useRef, useState } from 'react';
import { Clock, Layers, TrendingUp, Wrench } from 'lucide-react';
import { SOWS_PRINCIPLES } from '../../data/content';

function PrincipleIcon({ type }: { type: 'stale' | 'old' | 'weak' | 'simple' }) {
  const props = { className: 'w-5 h-5 text-amber', strokeWidth: 1.5 };
  if (type === 'stale') return <Layers {...props} />;
  if (type === 'old') return <Clock {...props} />;
  if (type === 'weak') return <Wrench {...props} />;
  return <TrendingUp {...props} />;
}

export function ContrarianCase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(idx);
            }
          });
        },
        { rootMargin: '-32% 0px -42% 0px', threshold: 0.1 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section
      id="sows"
      className="relative bg-evergreen text-ivory py-24 sm:py-32 rounded-t-[40px] -mt-6 z-20 dark-grain editorial-grid-dark"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Pinned Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-sage">
              The Contrarian Case · S.O.W.S.
            </div>
            <h2 className="section-headline text-ivory">
              Why <span className="font-serif italic font-normal text-amber">boring</span> wins.
            </h2>
            <p className="text-base leading-[1.7] text-sage/90 max-w-[44ch]">
              Ownership, not hype, is where wealth begins. When evaluating ordinary Main Street
              businesses, look for four quiet traits that keep speculators away and leave durable
              demand behind.
            </p>

            {/* Progress Rail */}
            <div className="pt-6 border-t border-sage/20">
              <div className="flex items-center gap-4">
                {SOWS_PRINCIPLES.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const isPassed = idx <= activeIndex;
                  return (
                    <button
                      key={item.word}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        cardRefs.current[idx]?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'center',
                        });
                      }}
                      className="group flex flex-col items-start gap-2 focus-visible:outline-amber"
                    >
                      <span
                        className={`text-2xl font-semibold tracking-tight transition-colors ${
                          isActive ? 'text-amber' : isPassed ? 'text-ivory' : 'text-sage/45'
                        }`}
                      >
                        {item.letter}
                      </span>
                      <span
                        className={`h-[2px] w-10 rounded-full transition-colors ${
                          isActive ? 'bg-amber' : isPassed ? 'bg-sage/70' : 'bg-sage/20'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 font-mono text-[11px] text-sage/75 tracking-[0.08em] uppercase">
                Stale · Old · Weak · Simple
              </p>
            </div>
          </div>

          {/* Right Stacking Cards */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            {SOWS_PRINCIPLES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={item.word}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  style={{
                    top: `${96 + idx * 20}px`,
                  }}
                  className={`lg:sticky rounded-[24px] p-7 sm:p-10 border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive
                      ? 'bg-[#134a3c] border-sage/35 shadow-[0_28px_60px_-20px_rgba(14,21,18,0.55)] scale-100'
                      : 'bg-[#104235] border-sage/18 shadow-[0_18px_40px_-20px_rgba(14,21,18,0.45)] lg:scale-[0.985] opacity-95'
                  }`}
                >
                  <div className="flex items-start justify-between gap-6 mb-6">
                    <div className="flex items-center gap-4">
                      <span
                        className={`text-6xl sm:text-7xl font-semibold leading-none tracking-[-0.04em] transition-colors duration-500 ${
                          isActive ? 'text-sage' : 'text-transparent'
                        }`}
                        style={{
                          WebkitTextStroke: isActive
                            ? '1.5px transparent'
                            : '1.5px rgba(169, 191, 179, 0.45)',
                        }}
                        aria-hidden="true"
                      >
                        {item.letter}
                      </span>
                      <div>
                        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber">
                          Principle 0{idx + 1}
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ivory">
                          {item.word}
                        </h3>
                      </div>
                    </div>
                    <div className="w-11 h-11 rounded-full border border-sage/25 bg-evergreen/60 flex items-center justify-center shrink-0">
                      <PrincipleIcon type={item.icon} />
                    </div>
                  </div>

                  <p className="text-lg font-medium text-ivory leading-snug mb-3">
                    {item.summary}
                  </p>
                  <p className="text-[15px] leading-[1.68] text-sage/88">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
