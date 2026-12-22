import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Info } from 'lucide-react';
import { Disclaimer } from '../ui/Disclaimer';
import { MagneticButton } from '../ui/MagneticButton';
import { LINKS } from '../../data/content';

function formatCurrency(val: number): string {
  const abs = Math.abs(Math.round(val));
  const str = abs.toLocaleString('en-US');
  return val < 0 ? `-$${str}` : `$${str}`;
}

function calcMonthlyPayment(principal: number, annualRatePct: number, years: number): number {
  if (principal <= 0 || years <= 0) return 0;
  const n = years * 12;
  const r = annualRatePct / 100 / 12;
  if (r === 0) return principal / n;
  return (principal * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
}

export function DealAnalyzer() {
  const [askingPrice, setAskingPrice] = useState(750000);
  const [annualCashFlow, setAnnualCashFlow] = useState(240000);
  const [downPaymentPct, setDownPaymentPct] = useState(15);
  const [interestRate, setInterestRate] = useState(9.5);
  const [loanTerm, setLoanTerm] = useState(10);
  const [sellerFinancing, setSellerFinancing] = useState(true);
  const [showFormulas, setShowFormulas] = useState(false);

  const metrics = useMemo(() => {
    const downPayment = askingPrice * (downPaymentPct / 100);
    const totalDebt = Math.max(0, askingPrice - downPayment);
    // Optional illustrative 20% seller-note split at 2% lower rate (clearly documented in formula drawer)
    const sellerNote = sellerFinancing ? totalDebt * 0.2 : 0;
    const bankLoan = totalDebt - sellerNote;

    const monthlyBank = calcMonthlyPayment(bankLoan, interestRate, loanTerm);
    const monthlySeller = sellerFinancing
      ? calcMonthlyPayment(sellerNote, Math.max(0, interestRate - 2), Math.min(loanTerm, 7))
      : 0;
    const monthlyDebtService = monthlyBank + monthlySeller;
    const annualDebtService = monthlyDebtService * 12;

    const monthlyCashFlowBeforeDebt = annualCashFlow / 12;
    const monthlyNetCashFlow = monthlyCashFlowBeforeDebt - monthlyDebtService;
    const annualNetCashFlow = monthlyNetCashFlow * 12;

    const multiple = annualCashFlow > 0 ? askingPrice / annualCashFlow : Infinity;
    const dscr = annualDebtService > 0 ? annualCashFlow / annualDebtService : Infinity;
    const paybackYears =
      annualNetCashFlow > 0
        ? downPayment > 0
          ? downPayment / annualNetCashFlow
          : 0
        : Infinity;

    // 7-year cumulative net cash flow curve vs asking price reference
    const years = 7;
    const series = Array.from({ length: years + 1 }, (_, year) => {
      const cumOperating = annualCashFlow * year;
      let cumAfterDebt = 0;
      for (let y = 1; y <= year; y++) {
        const bankPay = y <= loanTerm ? monthlyBank * 12 : 0;
        const sellPay = sellerFinancing && y <= Math.min(loanTerm, 7) ? monthlySeller * 12 : 0;
        cumAfterDebt += annualCashFlow - (bankPay + sellPay);
      }
      return { year, cumOperating, cumAfterDebt };
    });

    let verdict: 'Promising' | 'Needs work' | 'Pass' = 'Needs work';
    let verdictStyle = {
      bg: 'rgba(232, 163, 23, 0.16)',
      border: 'rgba(232, 163, 23, 0.45)',
      text: '#F4C152',
    };

    if (multiple <= 3.3 && dscr >= 1.5 && monthlyNetCashFlow > 2000) {
      verdict = 'Promising';
      verdictStyle = {
        bg: 'rgba(169, 191, 179, 0.16)',
        border: 'rgba(169, 191, 179, 0.45)',
        text: '#C6DDD0',
      };
    } else if (multiple > 4.2 || dscr < 1.15 || monthlyNetCashFlow <= 0) {
      verdict = 'Pass';
      verdictStyle = {
        bg: 'rgba(181, 84, 58, 0.18)',
        border: 'rgba(181, 84, 58, 0.5)',
        text: '#F09A84',
      };
    }

    return {
      downPayment,
      totalDebt,
      monthlyDebtService,
      monthlyNetCashFlow,
      annualNetCashFlow,
      multiple,
      dscr,
      paybackYears,
      series,
      verdict,
      verdictStyle,
    };
  }, [askingPrice, annualCashFlow, downPaymentPct, interestRate, loanTerm, sellerFinancing]);

  // Chart coordinates
  const chartW = 540;
  const chartH = 220;
  const padL = 56;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const maxY = useMemo(() => {
    const maxOp = Math.max(...metrics.series.map((d) => d.cumOperating));
    return Math.max(askingPrice * 1.18, maxOp * 1.08, 100000);
  }, [metrics.series, askingPrice]);

  const minY = useMemo(() => {
    const minNet = Math.min(...metrics.series.map((d) => d.cumAfterDebt), 0);
    return Math.min(0, minNet * 1.1);
  }, [metrics.series]);

  const xPos = (yr: number) => padL + (yr / 7) * plotW;
  const yPos = (val: number) => padT + ((maxY - val) / (maxY - minY)) * plotH;

  const operatingPath = metrics.series
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${xPos(d.year).toFixed(1)} ${yPos(d.cumOperating).toFixed(1)}`)
    .join(' ');
  const netPath = metrics.series
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${xPos(d.year).toFixed(1)} ${yPos(d.cumAfterDebt).toFixed(1)}`)
    .join(' ');
  const priceY = yPos(askingPrice);

  return (
    <section
      id="analyzer"
      className="relative bg-ink text-ivory py-24 sm:py-32 rounded-t-[40px] -mt-6 z-20 dark-grain editorial-grid-dark overflow-hidden"
    >
      {/* Subtle ambient evergreen glow */}
      <div
        className="pointer-events-none absolute top-0 right-1/4 w-[620px] h-[420px] rounded-full bg-evergreen/35 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber mb-3">
              Interactive Model · 02
            </div>
            <h2 className="section-headline text-ivory">The Deal Analyzer</h2>
            <p className="mt-3 text-base text-sage/85 max-w-[54ch] leading-relaxed">
              Test the basic math behind acquiring an ordinary business before you fall in love
              with a listing. Adjust price, cash flow, and financing terms live.
            </p>
          </div>
          <div className="flex flex-col sm:items-end gap-2">
            <motion.span
              layout
              animate={{
                backgroundColor: metrics.verdictStyle.bg,
                borderColor: metrics.verdictStyle.border,
                color: metrics.verdictStyle.text,
              }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center px-4 py-1.5 rounded-full border font-mono text-xs uppercase tracking-[0.12em] font-medium w-fit"
            >
              Verdict: {metrics.verdict}
            </motion.span>
            <span className="font-mono text-[11px] text-sage/65">
              Educational model only. Not financial advice.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Panel: Inputs */}
          <div className="lg:col-span-5 rounded-[24px] border border-white/10 bg-white/[0.03] backdrop-blur-sm p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-sm font-semibold text-ivory">Assumptions</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-sage/65">
                Illustrative inputs
              </span>
            </div>

            {/* Asking Price */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="da-price" className="text-sage/85 font-medium">
                  Asking price
                </label>
                <input
                  id="da-price"
                  type="number"
                  min={50000}
                  max={5000000}
                  step={25000}
                  value={askingPrice}
                  onChange={(e) =>
                    setAskingPrice(Math.max(50000, Math.min(5000000, Number(e.target.value) || 0)))
                  }
                  className="w-28 text-right bg-transparent border-b border-white/20 focus:border-amber outline-none font-mono text-sm text-ivory tabular-nums pb-0.5"
                />
              </div>
              <input
                type="range"
                aria-label="Asking price slider"
                min={50000}
                max={3000000}
                step={25000}
                value={Math.min(askingPrice, 3000000)}
                onChange={(e) => setAskingPrice(Number(e.target.value))}
                className="range-dark"
              />
            </div>

            {/* Annual Cash Flow */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="da-cf" className="text-sage/85 font-medium">
                  Annual cash flow (SDE)
                </label>
                <input
                  id="da-cf"
                  type="number"
                  min={10000}
                  max={2000000}
                  step={10000}
                  value={annualCashFlow}
                  onChange={(e) =>
                    setAnnualCashFlow(
                      Math.max(10000, Math.min(2000000, Number(e.target.value) || 0))
                    )
                  }
                  className="w-28 text-right bg-transparent border-b border-white/20 focus:border-amber outline-none font-mono text-sm text-ivory tabular-nums pb-0.5"
                />
              </div>
              <input
                type="range"
                aria-label="Annual cash flow slider"
                min={25000}
                max={1000000}
                step={10000}
                value={Math.min(annualCashFlow, 1000000)}
                onChange={(e) => setAnnualCashFlow(Number(e.target.value))}
                className="range-dark"
              />
            </div>

            {/* Down Payment */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="da-down" className="text-sage/85 font-medium">
                  Down payment
                </label>
                <span className="font-mono text-sm text-ivory tabular-nums">
                  {downPaymentPct}% · {formatCurrency(metrics.downPayment)}
                </span>
              </div>
              <input
                id="da-down"
                type="range"
                min={5}
                max={50}
                step={1}
                value={downPaymentPct}
                onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                className="range-dark"
              />
            </div>

            {/* Interest Rate & Loan Term */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="da-rate" className="text-sage/85 font-medium">
                    Interest rate
                  </label>
                  <span className="font-mono text-sm text-ivory tabular-nums">
                    {interestRate.toFixed(1)}%
                  </span>
                </div>
                <input
                  id="da-rate"
                  type="range"
                  min={4}
                  max={15}
                  step={0.25}
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="range-dark"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="da-term" className="text-sage/85 font-medium">
                    Loan term
                  </label>
                  <span className="font-mono text-sm text-ivory tabular-nums">{loanTerm} yrs</span>
                </div>
                <input
                  id="da-term"
                  type="range"
                  min={3}
                  max={15}
                  step={1}
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(Number(e.target.value))}
                  className="range-dark"
                />
              </div>
            </div>

            {/* Seller Financing Toggle */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <div>
                <div className="text-sm font-medium text-ivory">Include seller financing note</div>
                <div className="text-xs text-sage/65">
                  Assumes 20% of financed balance at rate − 2% (max 7 yrs)
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={sellerFinancing}
                aria-label="Toggle seller financing"
                onClick={() => setSellerFinancing((v) => !v)}
                className={`relative w-12 h-7 rounded-full transition-colors shrink-0 ${
                  sellerFinancing ? 'bg-amber' : 'bg-white/15'
                }`}
              >
                <motion.span
                  animate={{ x: sellerFinancing ? 22 : 4 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                  className={`block w-5 h-5 rounded-full ${
                    sellerFinancing ? 'bg-ink' : 'bg-ivory'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Right Panel: Bento Metrics + Line Chart */}
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Highlighted Primary Metric */}
              <div className="relative overflow-hidden rounded-[22px] border border-amber/30 bg-gradient-to-br from-evergreen/85 to-[#0b1f1a] p-5 sm:p-6">
                <div className="text-xs text-sage/85 font-medium mb-2">
                  Monthly cash flow after debt
                </div>
                <div className="text-3xl font-semibold text-ivory tabular-nums tracking-tight">
                  {formatCurrency(metrics.monthlyNetCashFlow)}
                </div>
                <div className="mt-2 font-mono text-[11px] text-amber/90 tabular-nums">
                  {formatCurrency(metrics.annualNetCashFlow)} / yr net
                </div>
              </div>

              <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                <div className="text-xs text-sage/80 font-medium mb-2">
                  Price-to-cash-flow multiple
                </div>
                <div className="text-3xl font-semibold text-ivory tabular-nums tracking-tight">
                  {Number.isFinite(metrics.multiple) ? `${metrics.multiple.toFixed(2)}×` : '—'}
                </div>
                <div className="mt-2 font-mono text-[11px] text-sage/65 tabular-nums">
                  DSCR {Number.isFinite(metrics.dscr) ? `${metrics.dscr.toFixed(2)}×` : '—'}
                </div>
              </div>

              <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                <div className="text-xs text-sage/80 font-medium mb-2">Est. payback period</div>
                <div className="text-3xl font-semibold text-ivory tabular-nums tracking-tight">
                  {Number.isFinite(metrics.paybackYears)
                    ? `${metrics.paybackYears.toFixed(1)} yrs`
                    : 'N/A'}
                </div>
                <div className="mt-2 font-mono text-[11px] text-sage/65 tabular-nums">
                  On {formatCurrency(metrics.downPayment)} down
                </div>
              </div>
            </div>

            {/* Hand-built SVG Chart */}
            <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-sm font-semibold text-ivory">
                    7-Year Cumulative Cash Flow vs. Price Paid
                  </h3>
                  <p className="text-xs text-sage/65 mt-0.5">
                    Static illustrative cash flow before owner compensation or taxes.
                  </p>
                </div>
                <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.08em]">
                  <span className="flex items-center gap-1.5 text-sage">
                    <span className="w-3 h-0.5 bg-sage inline-block" /> Pre-debt
                  </span>
                  <span className="flex items-center gap-1.5 text-amber">
                    <span className="w-3 h-0.5 bg-amber inline-block" /> After debt
                  </span>
                </div>
              </div>

              <div className="w-full overflow-x-auto">
                <svg
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  className="w-full min-w-[340px] h-auto"
                  role="img"
                  aria-label="Line chart comparing cumulative cash flow before and after debt against the asking price over seven years"
                >
                  {/* Horizontal gridlines */}
                  {[0, 0.33, 0.66, 1].map((t) => {
                    const y = padT + t * plotH;
                    const val = maxY - t * (maxY - minY);
                    return (
                      <g key={t}>
                        <line
                          x1={padL}
                          y1={y}
                          x2={chartW - padR}
                          y2={y}
                          stroke="rgba(169,191,179,0.12)"
                          strokeWidth="1"
                        />
                        <text
                          x={padL - 8}
                          y={y + 4}
                          textAnchor="end"
                          fill="rgba(169,191,179,0.6)"
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {val >= 1000000
                            ? `$${(val / 1000000).toFixed(1)}M`
                            : `$${Math.round(val / 1000)}k`}
                        </text>
                      </g>
                    );
                  })}

                  {/* Asking price reference dashed line */}
                  <line
                    x1={padL}
                    y1={priceY}
                    x2={chartW - padR}
                    y2={priceY}
                    stroke="rgba(255,255,255,0.38)"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  <text
                    x={chartW - padR - 4}
                    y={Math.max(padT + 10, priceY - 6)}
                    textAnchor="end"
                    fill="rgba(255,255,255,0.68)"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    Price {formatCurrency(askingPrice)}
                  </text>

                  {/* Pre-debt cumulative line */}
                  <motion.path
                    d={operatingPath}
                    fill="none"
                    stroke="#A9BFB3"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    animate={{ d: operatingPath }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />

                  {/* Post-debt cumulative line */}
                  <motion.path
                    d={netPath}
                    fill="none"
                    stroke="#E8A317"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    animate={{ d: netPath }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />

                  {/* Points & X-axis labels */}
                  {metrics.series.map((d) => (
                    <g key={d.year}>
                      <circle
                        cx={xPos(d.year)}
                        cy={yPos(d.cumAfterDebt)}
                        r="3"
                        fill="#E8A317"
                      />
                      <text
                        x={xPos(d.year)}
                        y={chartH - 10}
                        textAnchor="middle"
                        fill="rgba(169,191,179,0.65)"
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        Y{d.year}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              {/* Expandable formula drawer */}
              <div className="mt-5 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowFormulas((v) => !v)}
                  aria-expanded={showFormulas}
                  className="inline-flex items-center gap-2 text-xs font-medium text-sage hover:text-ivory transition-colors"
                >
                  <Info className="w-3.5 h-3.5 text-amber" />
                  <span>How this is calculated</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      showFormulas ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {showFormulas && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono text-sage/75 leading-relaxed">
                        <div>Multiple = Asking Price ÷ Annual Cash Flow</div>
                        <div>DSCR = Annual Cash Flow ÷ Annual Debt Service</div>
                        <div>Payback = Down Payment ÷ Annual Net Cash Flow</div>
                        <div>Debt Service uses standard amortizing monthly formula</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <Disclaimer tone="dark" compact />
              <MagneticButton
                href={LINKS.unconventionalAcquisitions}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-full bg-amber text-ink text-xs font-semibold hover:brightness-95 self-start sm:self-auto"
              >
                <span>Learn the full method</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
