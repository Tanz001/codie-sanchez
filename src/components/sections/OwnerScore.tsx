import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowUpRight, RotateCcw } from 'lucide-react';
import { LINKS, OWNER_SCORE_CLUSTERS } from '../../data/content';
import { Disclaimer } from '../ui/Disclaimer';
import { VerifyTag } from '../ui/VerifyTag';

export function OwnerScore() {
  const initialScores = useMemo(() => {
    const map: Record<number, number> = {};
    OWNER_SCORE_CLUSTERS.forEach((c) => {
      c.dimensions.forEach((d) => {
        map[d.id] = d.defaultScore;
      });
    });
    return map;
  }, []);

  const [scores, setScores] = useState<Record<number, number>>(initialScores);
  const [openClusters, setOpenClusters] = useState<Record<string, boolean>>({
    'cluster-a': true,
    'cluster-b': true,
    'cluster-c': false,
  });

  const allDimensions = useMemo(
    () => OWNER_SCORE_CLUSTERS.flatMap((c) => c.dimensions),
    []
  );

  const summary = useMemo(() => {
    const totalRaw = allDimensions.reduce((sum, d) => sum + (scores[d.id] ?? 0), 0);
    const totalPct = Math.round((totalRaw / 120) * 100);

    const weakest = [...allDimensions]
      .sort((a, b) => (scores[a.id] ?? 0) - (scores[b.id] ?? 0))
      .slice(0, 3);

    let verdict = 'Getting there';
    let verdictTone = { bg: 'rgba(232,163,23,0.18)', text: '#7D5400' };
    if (totalPct >= 75) {
      verdict = 'You own it';
      verdictTone = { bg: 'rgba(15,61,50,0.12)', text: '#0F3D32' };
    } else if (totalPct < 48) {
      verdict = 'The business owns you';
      verdictTone = { bg: 'rgba(181,84,58,0.14)', text: '#B5543A' };
    }

    return { totalRaw, totalPct, weakest, verdict, verdictTone };
  }, [allDimensions, scores]);

  // 12-axis SVG Radar geometry
  const size = 340;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 122;

  const angleFor = (idx: number) => (Math.PI * 2 * idx) / 12 - Math.PI / 2;

  const pointAt = (idx: number, ratio: number) => {
    const a = angleFor(idx);
    return {
      x: cx + Math.cos(a) * maxR * ratio,
      y: cy + Math.sin(a) * maxR * ratio,
    };
  };

  const dataPoints = allDimensions
    .map((d, idx) => {
      const p = pointAt(idx, (scores[d.id] ?? 0) / 10);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');

  const weakestIds = new Set(summary.weakest.map((w) => w.id));

  return (
    <section
      id="owner-score"
      className="relative bg-ivory text-ink py-24 sm:py-32 rounded-t-[40px] -mt-6 z-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-evergreen/75">
                Interactive Diagnostic · 03
              </span>
              <VerifyTag label="concept demo" />
            </div>
            <h2 className="section-headline text-ink">The Owner Score</h2>
            <p className="mt-3 text-base text-ink/72 max-w-[56ch] leading-relaxed">
              Concept demo of the 12-dimension diagnostic introduced in{' '}
              <span className="font-serif italic">Own or Be Owned</span>. Rate each dimension from
              1 to 10 to preview where the business relies on you most.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setScores(initialScores)}
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 rounded-full border border-stone bg-white text-xs font-medium text-ink/75 hover:text-evergreen hover:border-evergreen/35 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset scores
          </button>
        </div>

        <div className="editorial-card p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: 12 Sliders in 3 Collapsible Clusters */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between pb-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink/55">
                  3 clusters · 12 dimensions
                </span>
                <VerifyTag label="TODO: official dimension names" />
              </div>

              {OWNER_SCORE_CLUSTERS.map((cluster) => {
                const isOpen = openClusters[cluster.id];
                const clusterSum = cluster.dimensions.reduce(
                  (acc, d) => acc + (scores[d.id] ?? 0),
                  0
                );
                return (
                  <div
                    key={cluster.id}
                    className="rounded-2xl border border-stone bg-ivory/60 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenClusters((prev) => ({
                          ...prev,
                          [cluster.id]: !prev[cluster.id],
                        }))
                      }
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-stone/35 transition-colors"
                    >
                      <div>
                        <div className="text-sm font-semibold text-ink">{cluster.title}</div>
                        <div className="text-xs text-ink/60 mt-0.5">{cluster.subtitle}</div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-mono text-xs text-evergreen font-medium tabular-nums">
                          {clusterSum}/40
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-ink/60 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-2 space-y-4 border-t border-stone/70 bg-white">
                            {cluster.dimensions.map((dim) => {
                              const val = scores[dim.id];
                              const isWeak = weakestIds.has(dim.id);
                              return (
                                <div key={dim.id} className="space-y-1.5">
                                  <div className="flex items-center justify-between text-xs gap-2">
                                    <label
                                      htmlFor={`os-dim-${dim.id}`}
                                      className={`font-medium flex items-center gap-2 ${
                                        isWeak ? 'text-alert-clay' : 'text-ink/85'
                                      }`}
                                    >
                                      <span>{dim.name}</span>
                                      {isWeak && (
                                        <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-alert-clay">
                                          Focus
                                        </span>
                                      )}
                                    </label>
                                    <span className="font-mono text-xs text-ink tabular-nums font-medium">
                                      {val}/10
                                    </span>
                                  </div>
                                  <input
                                    id={`os-dim-${dim.id}`}
                                    type="range"
                                    min={1}
                                    max={10}
                                    step={1}
                                    value={val}
                                    onChange={(e) =>
                                      setScores((prev) => ({
                                        ...prev,
                                        [dim.id]: Number(e.target.value),
                                      }))
                                    }
                                    className="range-light"
                                  />
                                </div>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Right: 12-Axis Radar Chart + Total Dial + Verdict */}
            <div className="lg:col-span-6 flex flex-col items-center justify-between bg-ivory rounded-[20px] p-6 sm:p-8 border border-stone">
              <div className="w-full flex items-center justify-between gap-4 mb-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink/55">
                    Total Score
                  </span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-semibold text-ink tabular-nums tracking-tight">
                      {summary.totalPct}
                    </span>
                    <span className="text-sm text-ink/50 tabular-nums">/100</span>
                  </div>
                </div>
                <span
                  className="px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.08em] font-medium"
                  style={{
                    backgroundColor: summary.verdictTone.bg,
                    color: summary.verdictTone.text,
                  }}
                >
                  {summary.verdict}
                </span>
              </div>

              {/* 12-axis SVG Radar */}
              <div className="w-full max-w-[340px] mx-auto my-2">
                <svg
                  viewBox={`0 0 ${size} ${size}`}
                  className="w-full h-auto"
                  role="img"
                  aria-label={`Twelve-axis radar chart showing an illustrative Owner Score of ${summary.totalPct} out of 100`}
                >
                  {/* Concentric polygons */}
                  {[0.25, 0.5, 0.75, 1].map((level) => (
                    <polygon
                      key={level}
                      points={allDimensions
                        .map((_, idx) => {
                          const p = pointAt(idx, level);
                          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                        })
                        .join(' ')}
                      fill="none"
                      stroke="#E7E3DA"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Axis spokes & labels */}
                  {allDimensions.map((dim, idx) => {
                    const outer = pointAt(idx, 1);
                    const labelPos = pointAt(idx, 1.18);
                    const isWeak = weakestIds.has(dim.id);
                    return (
                      <g key={dim.id}>
                        <line
                          x1={cx}
                          y1={cy}
                          x2={outer.x}
                          y2={outer.y}
                          stroke="#E7E3DA"
                          strokeWidth="1"
                        />
                        <text
                          x={labelPos.x}
                          y={labelPos.y + 4}
                          textAnchor="middle"
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight={isWeak ? '600' : '400'}
                          fill={isWeak ? '#B5543A' : '#0F3D32'}
                        >
                          D{dim.id}
                        </text>
                      </g>
                    );
                  })}

                  {/* Data Polygon with Amber 20% fill and Evergreen stroke */}
                  <motion.polygon
                    animate={{ points: dataPoints }}
                    transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                    fill="rgba(232, 163, 23, 0.22)"
                    stroke="#0F3D32"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />

                  {/* Data vertices */}
                  {allDimensions.map((dim, idx) => {
                    const p = pointAt(idx, (scores[dim.id] ?? 0) / 10);
                    const isWeak = weakestIds.has(dim.id);
                    return (
                      <motion.circle
                        key={dim.id}
                        animate={{ cx: p.x, cy: p.y }}
                        transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                        r={isWeak ? 4.5 : 3.2}
                        fill={isWeak ? '#B5543A' : '#0F3D32'}
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />
                    );
                  })}
                </svg>
              </div>

              <div className="w-full pt-4 border-t border-stone flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="font-mono text-[10px] text-ink/60">
                  Concept demo. The official Owner Score is hers.
                </span>
                <a
                  href={LINKS.ownerScoreOfficial}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-evergreen hover:text-deep-moss whitespace-nowrap"
                >
                  <span>Take the official Owner Score</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* 3 Weakest Dimensions */}
          <div className="mt-8 pt-8 border-t border-stone">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-alert-clay mb-4">
              Lowest three dimensions — suggested first moves
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {summary.weakest.map((dim) => (
                <div
                  key={dim.id}
                  className="rounded-2xl border border-alert-clay/25 bg-alert-clay/[0.04] p-5"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-sm font-semibold text-ink">{dim.name}</span>
                    <span className="font-mono text-xs font-semibold text-alert-clay tabular-nums">
                      {scores[dim.id]}/10
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-ink/75">{dim.tip}</p>
                </div>
              ))}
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
