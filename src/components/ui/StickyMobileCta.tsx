import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { LINKS } from '../../data/content';

export function StickyMobileCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const check = () => {
      const y = window.scrollY;
      const finalCta = document.getElementById('final-cta');
      let nearEnd = false;
      if (finalCta) {
        const rect = finalCta.getBoundingClientRect();
        nearEnd = rect.top < window.innerHeight * 0.92;
      }
      setShow(y > 460 && !nearEnd);
    };

    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check, { passive: true });
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 72, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 72, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-3 left-3 right-3 z-40 md:hidden"
        >
          <a
            href={LINKS.bookPrimary}
            className="flex items-center justify-between gap-3 w-full px-4 py-3 rounded-full bg-evergreen text-ivory shadow-[0_12px_30px_-8px_rgba(14,21,18,0.45)] border border-sage/20"
          >
            <span className="text-sm font-medium whitespace-nowrap truncate">
              Get Own or Be Owned
            </span>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber text-ink shrink-0">
              <ArrowRight className="w-4 h-4" />
            </span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
