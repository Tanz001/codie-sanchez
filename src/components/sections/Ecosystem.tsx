import React, { useState } from 'react';
import {
  ArrowUpRight,
  Mail,
  Briefcase,
  Building2,
  TrendingUp,
  Users,
  Award,
} from 'lucide-react';
import { LINKS } from '../../data/content';
import { CountUp } from '../ui/CountUp';
import { VerifyTag } from '../ui/VerifyTag';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setCoords((c) => ({ ...c, active: false }))}
      className={`group relative overflow-hidden editorial-card p-7 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${className}`}
    >
      {/* Subtle cursor spotlight gradient */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${coords.x}% ${coords.y}%, rgba(169, 191, 179, 0.22), transparent 65%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </div>
  );
}

export function Ecosystem() {
  return (
    <section
      id="ecosystem"
      className="relative bg-white text-ink py-24 sm:py-32 rounded-t-[40px] -mt-6 z-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-evergreen/75 mb-3">
              The Ecosystem
            </div>
            <h2 className="section-headline text-ink">
              Media, education, capital &amp; ownership.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-ink/70 max-w-[44ch] leading-relaxed">
            Whether you are reading your first deal memo or managing multiple operating teams,
            there is a practical door into the work.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {/* Large Featured Card: Contrarian Thinking */}
          <SpotlightCard className="md:col-span-4 bg-ivory/45">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
              <div className="lg:col-span-7 space-y-4">
                <div className="w-10 h-10 rounded-full bg-evergreen text-ivory flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-ink">
                    Contrarian Thinking
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-evergreen/70">
                    <span>Newsletter · YouTube · Media</span>
                    <VerifyTag label="update counts" />
                  </div>
                </div>
                <p className="text-sm leading-[1.68] text-ink/74">
                  Launched in 2019 to make Main Street ownership understandable without jargon.
                  Reported ~15M combined social following and 2.5M+ newsletter subscribers.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-ink/55">
                    Best for: Aspiring owners &amp; curious operators
                  </span>
                  <a
                    href={LINKS.newsletter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-evergreen hover:text-deep-moss"
                  >
                    <span>Join the Free Newsletter</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>

              {/* Mini Inbox Preview */}
              <div className="lg:col-span-5 space-y-2.5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5">
                {[
                  { subject: 'Why boring wins in slow markets', date: 'Issue preview' },
                  { subject: 'The 12 P’s bottleneck audit', date: 'Operator memo' },
                  { subject: 'Before you buy your first business', date: 'Field guide' },
                ].map((mail, i) => (
                  <div
                    key={mail.subject}
                    className={`rounded-xl border border-stone bg-white px-4 py-3 shadow-sm ${
                      i === 0 ? 'border-evergreen/25' : ''
                    }`}
                  >
                    <div className="font-mono text-[10px] text-evergreen/65 uppercase tracking-[0.08em]">
                      {mail.date}
                    </div>
                    <div className="text-xs font-semibold text-ink mt-0.5 truncate">
                      {mail.subject}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* Unconventional Acquisitions */}
          <SpotlightCard className="md:col-span-2">
            <div>
              <div className="w-10 h-10 rounded-full border border-stone bg-ivory text-evergreen flex items-center justify-center mb-5">
                <Briefcase className="w-4 h-4" />
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-ink">
                Unconventional Acquisitions
              </h3>
              <p className="mt-2.5 text-sm leading-[1.65] text-ink/72">
                Practical training that teaches everyday people how to source, underwrite, and buy
                small businesses.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-stone flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-ink/55 uppercase tracking-[0.08em]">
                First-time buyers
              </span>
              <a
                href={LINKS.unconventionalAcquisitions}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-evergreen hover:text-deep-moss"
              >
                Explore
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </SpotlightCard>

          {/* Main Street Hold Co */}
          <SpotlightCard className="md:col-span-2">
            <div>
              <div className="w-10 h-10 rounded-full border border-stone bg-ivory text-evergreen flex items-center justify-center mb-5">
                <Building2 className="w-4 h-4" />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-semibold tracking-tight text-ink">
                  Main Street Hold Co
                </h3>
                <VerifyTag label="verify" />
              </div>
              <p className="mt-2.5 text-sm leading-[1.65] text-ink/72">
                Holding company of “boring” service businesses—car washes, laundromats, roofing,
                painting, and handyman operations. Described as a nine-figure portfolio.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-stone flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-ink/55 uppercase tracking-[0.08em]">
                Operating portfolio
              </span>
              <span className="text-xs font-medium text-evergreen/70">Holdings</span>
            </div>
          </SpotlightCard>

          {/* Contrarian Thinking Capital */}
          <SpotlightCard className="md:col-span-2">
            <div>
              <div className="w-10 h-10 rounded-full border border-stone bg-ivory text-evergreen flex items-center justify-center mb-5">
                <TrendingUp className="w-4 h-4" />
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-ink">
                Contrarian Thinking Capital
              </h3>
              <p className="mt-2.5 text-sm leading-[1.65] text-ink/72">
                Backing software, infrastructure, and companies built to support small-business
                growth and Main Street resilience.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-stone flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-ink/55 uppercase tracking-[0.08em]">
                Venture &amp; founders
              </span>
              <span className="text-xs font-medium text-evergreen/70">Capital</span>
            </div>
          </SpotlightCard>

          {/* Communities */}
          <SpotlightCard className="md:col-span-2">
            <div>
              <div className="w-10 h-10 rounded-full border border-stone bg-ivory text-evergreen flex items-center justify-center mb-5">
                <Users className="w-4 h-4" />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-semibold tracking-tight text-ink">Communities</h3>
                <VerifyTag label="verify offers" />
              </div>
              <p className="mt-2.5 text-sm leading-[1.65] text-ink/72">
                Peer rooms and accountability programs where buyers and owners compare playbooks,
                deal structures, and operational lessons.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-stone flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-ink/55 uppercase tracking-[0.08em]">
                Active operators
              </span>
              <a
                href={LINKS.newsletter}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-evergreen hover:text-deep-moss"
              >
                Learn more
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </SpotlightCard>

          {/* Wide Grants Card */}
          <div className="md:col-span-6 rounded-[24px] bg-evergreen text-ivory p-7 sm:p-10 border border-sage/20 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <Award className="w-4 h-4 text-amber" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber">
                  Grant Program · With Bizee
                </span>
                <VerifyTag tone="dark" label="verify details" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ivory">
                <CountUp end={100000} prefix="$" duration={1500} /> for four entrepreneurs
              </h3>
              <p className="text-sm sm:text-base text-sage/88 leading-relaxed">
                Tied to the launch of <span className="font-serif italic">Own or Be Owned</span>,
                four entrepreneurs are selected to receive $25,000 each to launch or grow their
                business. Confirm official eligibility dates and application terms before launch.
              </p>
            </div>
            <a
              href={LINKS.bookPrimary}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-amber text-ink text-sm font-semibold hover:brightness-95 transition-all whitespace-nowrap shrink-0 self-start md:self-center"
            >
              <span>Explore Book &amp; Updates</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
