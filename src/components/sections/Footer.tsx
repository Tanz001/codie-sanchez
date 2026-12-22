import React, { useEffect, useState } from 'react';
import { ArrowUp, ArrowRight, Check } from 'lucide-react';
import { KeyGlyph } from '../ui/KeyGlyph';
import { Disclaimer } from '../ui/Disclaimer';
import { LINKS } from '../../data/content';

export function Footer() {
  const [scrollPct, setScrollPct] = useState(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(total > 0 ? Math.min(1, Math.max(0, y / total)) : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const handleMiniSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return;
    // TODO: connect live newsletter provider
    setSubscribed(true);
    setEmail('');
  };

  const ringRadius = 21;
  const ringCircumference = 2 * Math.PI * ringRadius;

  return (
    <footer className="relative bg-ink text-ivory border-t border-white/10 pt-16 pb-20 md:pb-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand + Mini Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-ivory"
            >
              <KeyGlyph className="w-5 h-5 text-amber" strokeWidth={1.6} />
              <span>Codie Sanchez</span>
            </a>
            <p className="text-sm text-sage/75 leading-relaxed max-w-[34ch]">
              Founder of Contrarian Thinking, bestselling author, and owner of Main Street Hold Co.
              Based in Austin, Texas.
            </p>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 text-xs text-amber font-medium">
                <Check className="w-4 h-4" />
                <span>You’re in (demo signup).</span>
              </div>
            ) : (
              <form onSubmit={handleMiniSubmit} className="flex items-center gap-2 max-w-xs">
                <label htmlFor="footer-email" className="sr-only">
                  Email for newsletter
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Free newsletter email"
                  className="flex-1 min-w-0 px-3.5 py-2.5 rounded-full bg-white/8 border border-white/15 text-xs text-ivory placeholder:text-sage/55 focus:border-amber outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="w-9 h-9 rounded-full bg-amber text-ink flex items-center justify-center shrink-0 hover:brightness-95 transition-all"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-sage/60 mb-4">
                Books
              </h3>
              <ul className="space-y-2.5 text-sage/85">
                <li>
                  <a href="#books" className="hover:text-ivory transition-colors">
                    Own or Be Owned
                  </a>
                </li>
                <li>
                  <a href="#books" className="hover:text-ivory transition-colors">
                    Main Street Millionaire
                  </a>
                </li>
                <li>
                  <a href="#owner-score" className="hover:text-ivory transition-colors">
                    Owner Score Demo
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-sage/60 mb-4">
                Learn
              </h3>
              <ul className="space-y-2.5 text-sage/85">
                <li>
                  <a
                    href={LINKS.newsletter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ivory transition-colors"
                  >
                    Free Newsletter
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.unconventionalAcquisitions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ivory transition-colors"
                  >
                    Unconventional Acquisitions
                  </a>
                </li>
                <li>
                  <a href="#analyzer" className="hover:text-ivory transition-colors">
                    Deal Analyzer
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-sage/60 mb-4">
                Watch
              </h3>
              <ul className="space-y-2.5 text-sage/85">
                <li>
                  <a
                    href={LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ivory transition-colors"
                  >
                    YouTube Channel
                  </a>
                </li>
                <li>
                  <a href="#speaking" className="hover:text-ivory transition-colors">
                    Podcasts &amp; Press
                  </a>
                </li>
                <li>
                  <a href="#speaking" className="hover:text-ivory transition-colors">
                    Keynotes
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-sage/60 mb-4">
                Connect
              </h3>
              <ul className="space-y-2.5 text-sage/85">
                {LINKS.social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-ivory transition-colors"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Back-to-top circular button with scroll progress ring */}
          <div className="lg:col-span-2 flex lg:justify-end items-start">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="group relative w-12 h-12 rounded-full flex items-center justify-center text-ivory hover:text-amber transition-colors"
            >
              <svg
                viewBox="0 0 48 48"
                className="w-12 h-12 -rotate-90 absolute inset-0"
                aria-hidden="true"
              >
                <circle
                  cx="24"
                  cy="24"
                  r={ringRadius}
                  fill="none"
                  stroke="rgba(169,191,179,0.2)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="24"
                  cy="24"
                  r={ringRadius}
                  fill="none"
                  stroke="#E8A317"
                  strokeWidth="1.5"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringCircumference * (1 - scrollPct)}
                />
              </svg>
              <ArrowUp className="w-4 h-4 relative z-10 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Bottom Legal, Disclaimer & Concept Line */}
        <div className="pt-8 space-y-4">
          <Disclaimer tone="dark" compact />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-sage/60">
            <div className="flex flex-wrap items-center gap-4">
              <span>© {new Date().getFullYear()} Codie Sanchez</span>
              <a href="#top" className="hover:text-ivory transition-colors">
                Privacy
              </a>
              <a href="#top" className="hover:text-ivory transition-colors">
                Terms
              </a>
            </div>
            <div className="font-mono text-[10px] tracking-[0.06em] text-sage/55">
              Designed as a concept. Replace placeholders before launch.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
