import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Headphones } from 'lucide-react';
import { LINKS, OWN_OR_BE_OWNED_INSIDE } from '../../data/content';
import { ImageSlot } from '../ui/ImageSlot';
import { MagneticButton } from '../ui/MagneticButton';
import { VerifyTag } from '../ui/VerifyTag';

function BookTilt({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);

  const springX = useSpring(rotX, { stiffness: 200, damping: 20 });
  const springY = useSpring(rotY, { stiffness: 200, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    // Max 6 degrees tilt as specified
    rotY.set(px * 12);
    rotX.set(-py * 12);
  };

  const handleLeave = () => {
    rotX.set(0);
    rotY.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 1100 }}
      className={className}
    >
      <motion.div
        style={
          prefersReduced
            ? undefined
            : { rotateX: springX, rotateY: springY, transformStyle: 'preserve-3d' }
        }
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function Books() {
  return (
    <section
      id="books"
      className="relative bg-evergreen text-ivory py-24 sm:py-32 rounded-t-[40px] -mt-6 z-20 dark-grain editorial-grid-dark overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left: Two-Book 3D Showcase */}
          <div className="lg:col-span-6 relative flex items-center justify-center py-8 sm:py-12 min-h-[420px] sm:min-h-[500px]">
            {/* Secondary Book partially behind */}
            <div className="hidden sm:block absolute right-2 lg:right-4 top-8 w-[225px] md:w-[248px] opacity-95 -rotate-[4deg]">
              <BookTilt>
                <div
                  className="rounded-r-2xl rounded-l-md overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] aspect-[2/3]"
                  data-cursor="View"
                >
                  <ImageSlot
                    variant="book-secondary"
                    label="Replace: book cover"
                    title="Main Street Millionaire"
                    subtitle="How to Make Extraordinary Wealth Buying Ordinary Businesses"
                    className="w-full h-full"
                  />
                </div>
              </BookTilt>
            </div>

            {/* Primary Book Foreground */}
            <div className="relative z-10 sm:mr-28 md:mr-36 w-[250px] sm:w-[290px] md:w-[315px]">
              <BookTilt>
                <div
                  className="rounded-r-2xl rounded-l-md overflow-hidden shadow-[0_40px_80px_-22px_rgba(0,0,0,0.72)] aspect-[2/3]"
                  data-cursor="View"
                >
                  <ImageSlot
                    variant="book-primary"
                    label="Replace: book cover"
                    title="Own or Be Owned"
                    subtitle="Build a Business So Good It Doesn’t Need You"
                    className="w-full h-full"
                  />
                </div>
              </BookTilt>

              {/* Audio note */}
              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-sage/85">
                <Headphones className="w-3.5 h-3.5 text-amber" />
                <span>Also on audio, read by Codie</span>
                <VerifyTag tone="dark" label="verify" />
              </div>
            </div>
          </div>

          {/* Right: Copy, What's Inside & Retailers */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber">
                Launched September 18, 2026
              </span>
              <VerifyTag tone="dark" label="dates vary by region" />
            </div>

            <h2 className="section-headline text-ivory">Own or Be Owned</h2>
            <p className="font-serif italic text-xl sm:text-2xl text-sage leading-snug">
              Build a business so good it doesn’t need you.
            </p>
            <p className="text-[15px] leading-[1.7] text-sage/85 max-w-[54ch]">
              A no-nonsense operating playbook for owners already in the arena. Stop chasing
              heroics—install the diagnostics, people, and weekly scoreboard that turn a demanding
              job into a durable asset.
            </p>

            {/* Animated What's Inside list */}
            <div className="pt-2 space-y-3 border-t border-sage/20">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-sage/65 pt-2">
                Inside the playbook
              </div>
              {OWN_OR_BE_OWNED_INSIDE.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: idx * 0.07 }}
                  className="flex items-start gap-3"
                >
                  <span className="w-5 h-5 rounded-full bg-amber/15 border border-amber/35 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-amber" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-ivory">{item.title}</div>
                    <div className="text-xs text-sage/80 leading-relaxed mt-0.5">{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Who it's for */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-3 font-mono text-[11px] text-sage/80">
              <span className="text-amber uppercase tracking-[0.1em]">Best for:</span>
              <span>Overworked founders</span>
              <span aria-hidden="true">·</span>
              <span>First-time acquirers</span>
              <span aria-hidden="true">·</span>
              <span>Small-business operators</span>
            </div>

            {/* Retailer Row */}
            <div className="pt-3 flex flex-wrap items-center gap-2.5">
              {[
                { label: 'Amazon', href: LINKS.retailers.amazon },
                { label: 'Barnes & Noble', href: LINKS.retailers.barnesNoble },
                { label: 'Bookshop.org', href: LINKS.retailers.bookshop },
                { label: 'Audible', href: LINKS.retailers.audible },
              ].map((store, idx) => (
                <MagneticButton
                  key={store.label}
                  href={store.href}
                  strength={6}
                  className={`px-4 py-2.5 rounded-full text-xs font-semibold ${
                    idx === 0
                      ? 'bg-amber text-ink hover:brightness-95'
                      : 'border border-sage/30 text-ivory hover:bg-white/10'
                  }`}
                >
                  <span>{store.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </MagneticButton>
              ))}
              <VerifyTag tone="dark" label="TODO confirm links" />
            </div>

            {/* Secondary book footnote */}
            <p className="pt-4 border-t border-sage/15 text-xs text-sage/75 leading-relaxed">
              Looking for your first acquisition? Start with{' '}
              <span className="text-ivory font-medium">Main Street Millionaire</span> (December
              2024, Instant NYT Bestseller)—the guide to buying ordinary businesses.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
