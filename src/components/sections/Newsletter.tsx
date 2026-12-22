import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { NEWSLETTER_SAMPLE_ISSUES } from '../../data/content';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    // TODO: wire real newsletter provider endpoint
    window.setTimeout(() => {
      setStatus('success');
    }, 650);
  };

  return (
    <section
      id="newsletter"
      className="relative bg-ivory py-16 sm:py-24 rounded-t-[40px] -mt-6 z-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-[32px] bg-evergreen text-ivory px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 dark-grain">
          {/* Subtle sage radial light */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-sage/12 blur-[100px]"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy & Form */}
            <div className="lg:col-span-6 space-y-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber">
                Contrarian Thinking Newsletter
              </div>
              <h2 className="section-headline text-ivory">
                Think differently about money and ownership.
              </h2>
              <p className="text-base text-sage/90 leading-relaxed max-w-[46ch]">
                Practical notes on buying boring businesses, building systems that scale without
                heroics, and owning more of your own calendar.
              </p>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-3 px-5 py-4 rounded-2xl bg-white/10 border border-sage/30"
                >
                  <span className="w-9 h-9 rounded-full bg-amber text-ink flex items-center justify-center shrink-0">
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    >
                      <Check className="w-5 h-5" />
                    </motion.span>
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-ivory">You’re in.</div>
                    <div className="text-xs text-sage/80">
                      Demo signup complete · TODO connect live email provider.
                    </div>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-2.5 max-w-md">
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <label htmlFor="nl-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="nl-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="flex-1 px-4 py-3.5 rounded-full bg-white/10 border border-sage/30 text-sm text-ivory placeholder:text-sage/60 focus:border-amber outline-none transition-colors"
                    />
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-amber text-ink text-sm font-semibold hover:brightness-95 transition-all whitespace-nowrap shrink-0 disabled:opacity-70"
                    >
                      {status === 'loading' ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <>
                          <span>Subscribe</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                  {error && (
                    <p className="text-xs text-[#F5B09B] font-medium pl-2" role="alert">
                      {error}
                    </p>
                  )}
                  <p className="text-xs text-sage/70 pl-2">Free. Unsubscribe anytime.</p>
                </form>
              )}
            </div>

            {/* Right: 3 Stacked Sample Inbox Cards that Fan Out on Scroll */}
            <div className="lg:col-span-6 relative flex flex-col gap-3.5">
              {NEWSLETTER_SAMPLE_ISSUES.map((issue, idx) => (
                <motion.div
                  key={issue.title}
                  initial={{ opacity: 0, y: 26, rotate: idx === 1 ? -1 : idx === 2 ? 1 : 0 }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    x: idx === 0 ? 0 : idx === 1 ? 14 : 28,
                    rotate: 0,
                  }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-2xl bg-white text-ink p-5 border border-stone shadow-[0_18px_36px_-18px_rgba(14,21,18,0.45)] max-w-md lg:max-w-[92%]"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-evergreen font-medium">
                      {issue.tag}
                    </span>
                    <span className="font-mono text-[10px] text-ink/50">{issue.readTime}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-ink leading-snug">{issue.title}</h3>
                  <p className="mt-1.5 text-xs text-ink/68 leading-relaxed">{issue.excerpt}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
