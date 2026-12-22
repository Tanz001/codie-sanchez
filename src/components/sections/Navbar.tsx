import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { KeyGlyph } from '../ui/KeyGlyph';
import { LINKS, NAV_ITEMS } from '../../data/content';

export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (mobileOpen) {
        setHidden(false);
      } else if (y > 160 && y > lastY + 4) {
        setHidden(true);
      } else if (y < lastY - 4 || y <= 80) {
        setHidden(false);
      }
      lastY = y;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileOpen]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-full focus:bg-evergreen focus:text-amber focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled ? 'pt-3' : 'pt-5'
        } ${hidden ? '-translate-y-28' : 'translate-y-0'}`}
      >
        <div
          className={`mx-auto max-w-6xl rounded-full border border-stone/90 bg-white/85 backdrop-blur-md shadow-[0_10px_30px_-14px_rgba(14,21,18,0.14)] flex items-center justify-between gap-4 lg:gap-8 transition-all duration-300 ${
            scrolled ? 'px-4 sm:px-5 py-2' : 'px-4 sm:px-6 py-2.5'
          }`}
        >
          {/* Zone 1: Brand wordmark + Key glyph */}
          <a
            href="#top"
            className="flex items-center gap-2 text-ink font-semibold tracking-[-0.025em] text-[15px] whitespace-nowrap shrink-0"
          >
            <KeyGlyph className="w-5 h-5 text-evergreen shrink-0" strokeWidth={1.6} />
            <span>Codie Sanchez</span>
          </a>

          {/* Zone 2: Single-line navigation links */}
          <nav
            className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-ink/75"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative whitespace-nowrap shrink-0 py-1 transition-colors hover:text-evergreen ${
                    isActive ? 'text-evergreen font-semibold' : ''
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-amber rounded-full"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary action / mobile trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={LINKS.bookPrimary}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-full bg-amber text-ink text-[13px] font-semibold whitespace-nowrap shrink-0 hover:brightness-95 transition-all"
            >
              Get the Book
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-stone bg-ivory text-ink hover:border-evergreen/40 transition-colors shrink-0"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Evergreen Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.45, ease: [0.87, 0, 0.13, 1] }}
            className="fixed inset-0 z-[90] bg-evergreen text-ivory flex flex-col justify-between p-6 sm:p-8 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between">
              <a
                href="#top"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 text-ivory font-semibold tracking-tight text-lg"
              >
                <KeyGlyph className="w-5 h-5 text-amber" strokeWidth={1.6} />
                <span>Codie Sanchez</span>
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="w-11 h-11 rounded-full border border-sage/30 flex items-center justify-center text-ivory hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-3 my-auto py-8" aria-label="Mobile links">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + idx * 0.055, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center justify-between py-2.5 border-b border-sage/15 text-3xl sm:text-4xl font-semibold tracking-tight text-ivory hover:text-amber transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-sage/70">0{idx + 1}</span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-3">
              <a
                href={LINKS.bookPrimary}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-4 rounded-full bg-amber text-ink font-semibold text-base"
              >
                <span>Get Own or Be Owned</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={LINKS.newsletter}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center w-full py-3.5 rounded-full border border-sage/35 text-ivory font-medium text-sm"
              >
                Join the Free Newsletter
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
