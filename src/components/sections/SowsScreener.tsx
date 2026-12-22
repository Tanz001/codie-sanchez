import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, RotateCcw } from 'lucide-react';
import { SCREENER_QUESTIONS } from '../../data/content';
import { Disclaimer } from '../ui/Disclaimer';

export function SowsScreener() {
  const [answers, setAnswers] = useState<Record<string, boolean>>({
    recurring: true,
    'basic-need': true,
    'owner-dependent': false,
    'stale-industry': true,
    'clean-upside': false,
  });

  const evaluation = useMemo(() => {
    let score = 0;
    const greenFlags: string[] = [];
    const redFlags: string[] = [];

    SCREENER_QUESTIONS.forEach((q) => {
      const val = answers[q.id];
      const isGood = q.positiveWhenTrue ? val : !val;
      if (isGood) {
        score += q.weight;
        greenFlags.push(q.greenFlag);
      } else {
        redFlags.push(q.redFlag);
      }
    });

    let label = 'Weak fit';
    let toneColor = '#B5543A';
    let summary =
      'Multiple signals suggest high risk or heavy founder dependence. Pause and inspect the operating risks before spending more time.';

    if (score >= 80) {
      label = 'Strong S.O.W.S. fit';
      toneColor = '#0F3D32';
      summary =
        'This profile checks most of the quiet, durable boxes worth studying further. Next step: verify the real tax returns, bank statements, and customer retention.';
    } else if (score >= 52) {
      label = 'Mixed — dig deeper';
      toneColor = '#E8A317';
      summary =
        'Promising traits, with a couple of caution flags to underwrite carefully. Structure, pricing, and transition planning will matter heavily here.';
    }

    return { score, greenFlags, redFlags, label, toneColor, summary };
  }, [answers]);

  // Semicircle gauge angle (-90 deg = 0%, +90 deg = 100%)
  const needleRotation = -90 + (evaluation.score / 100) * 180;
  const arcLength = Math.PI * 84; // radius 84

  const toggle = (id: string, val: boolean) => {
    setAnswers((prev) => ({ ...prev, [id]: val }));
  };

  const reset = () => {
    setAnswers({
      recurring: true,
      'basic-need': true,
      'owner-dependent': false,
      'stale-industry': true,
      'clean-upside': false,
    });
  };

  return (
    <section
      id="tools"
      className="relative bg-ivory text-ink py-24 sm:py-32 rounded-t-[40px] -mt-6 z-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-evergreen/75 mb-3">
              Interactive Diagnostic · 01
            </div>
            <h2 className="section-headline text-ink">The S.O.W.S. Screener</h2>
            <p className="mt-3 text-base text-ink/72 max-w-[54ch] leading-relaxed">
              Evaluating a small business? Toggle five gut-check questions to see how closely it
              resembles a durable, boring company worth inspecting.
            </p>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 rounded-full border border-stone bg-white text-xs font-medium text-ink/75 hover:text-evergreen hover:border-evergreen/35 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset demo
          </button>
        </div>

        <div className="editorial-card p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: 5 Toggle Questions */}
            <div className="lg:col-span-7 divide-y divide-stone">
              {SCREENER_QUESTIONS.map((q) => {
                const value = answers[q.id];
                return (
                  <div
                    key={q.id}
                    className="py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="max-w-md">
                      <div className="text-[15px] font-semibold text-ink leading-snug">
                        {q.question}
                      </div>
                      <p className="mt-1 text-xs text-ink/60 leading-relaxed">{q.note}</p>
                    </div>

                    <div
                      className="inline-flex items-center p-1 rounded-full bg-ivory border border-stone shrink-0 self-start sm:self-center"
                      role="group"
                      aria-label={q.question}
                    >
                      {([true, false] as const).map((choice) => {
                        const active = value === choice;
                        return (
                          <button
                            key={String(choice)}
                            type="button"
                            onClick={() => toggle(q.id, choice)}
                            aria-pressed={active}
                            className={`relative px-4 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap ${
                              active ? 'text-ivory' : 'text-ink/65 hover:text-ink'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId={`toggle-pill-${q.id}`}
                                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                className="absolute inset-0 rounded-full bg-evergreen"
                              />
                            )}
                            <span className="relative z-10">{choice ? 'Yes' : 'No'}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: Live Gauge & Flags */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-ivory rounded-[20px] p-6 sm:p-7 border border-stone">
              <div className="flex flex-col items-center text-center">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/55 mb-2">
                  Illustrative Fit Score
                </span>

                {/* Semicircle SVG Gauge */}
                <div className="relative w-56 h-32">
                  <svg viewBox="0 0 200 112" className="w-full h-full overflow-visible" aria-hidden="true">
                    {/* Track */}
                    <path
                      d="M 16 98 A 84 84 0 0 1 184 98"
                      fill="none"
                      stroke="#E7E3DA"
                      strokeWidth="14"
                      strokeLinecap="round"
                    />
                    {/* Active arc */}
                    <motion.path
                      d="M 16 98 A 84 84 0 0 1 184 98"
                      fill="none"
                      stroke={evaluation.toneColor}
                      strokeWidth="14"
                      strokeLinecap="round"
                      strokeDasharray={arcLength}
                      animate={{
                        strokeDashoffset: arcLength * (1 - evaluation.score / 100),
                      }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    />
                    {/* Needle */}
                    <motion.g
                      animate={{ rotate: needleRotation }}
                      transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                      style={{ originX: '100px', originY: '98px' }}
                    >
                      <line
                        x1="100"
                        y1="98"
                        x2="100"
                        y2="26"
                        stroke="#0E1512"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </motion.g>
                    <circle cx="100" cy="98" r="5" fill="#0E1512" />
                  </svg>
                  <div className="absolute left-0 right-0 bottom-0 flex flex-col items-center">
                    <span className="text-3xl font-semibold text-ink tabular-nums leading-none">
                      {evaluation.score}
                      <span className="text-sm font-normal text-ink/50">/100</span>
                    </span>
                  </div>
                </div>

                <div
                  className="mt-4 inline-flex items-center px-3 py-1 rounded-full font-mono text-[11px] uppercase tracking-[0.1em] font-medium"
                  style={{
                    backgroundColor:
                      evaluation.score >= 80
                        ? 'rgba(15, 61, 50, 0.12)'
                        : evaluation.score >= 52
                        ? 'rgba(232, 163, 23, 0.2)'
                        : 'rgba(181, 84, 58, 0.14)',
                    color: evaluation.score >= 52 && evaluation.score < 80 ? '#7D5400' : evaluation.toneColor,
                  }}
                >
                  {evaluation.label}
                </div>

                <p className="mt-3 text-sm text-ink/72 leading-relaxed">{evaluation.summary}</p>
              </div>

              <div className="mt-6 pt-5 border-t border-stone space-y-3">
                <AnimatePresence mode="popLayout">
                  {evaluation.greenFlags.map((flag) => (
                    <motion.div
                      key={flag}
                      layout
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      transition={{ duration: 0.25 }}
                      className="flex items-start gap-2.5 text-xs text-evergreen leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-evergreen" />
                      <span>{flag}</span>
                    </motion.div>
                  ))}
                  {evaluation.redFlags.map((flag) => (
                    <motion.div
                      key={flag}
                      layout
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      transition={{ duration: 0.25 }}
                      className="flex items-start gap-2.5 text-xs text-alert-clay leading-relaxed"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-alert-clay" />
                      <span>{flag}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 px-1">
          <Disclaimer compact />
        </div>
      </div>
    </section>
  );
}
