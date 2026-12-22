import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1350);

    return () => window.clearTimeout(timer);
  }, [prefersReduced, onComplete]);

  const handleSkip = () => {
    setVisible(false);
  };

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.72, ease: [0.87, 0, 0.13, 1] }}
          className="fixed inset-0 z-[100] bg-ivory flex flex-col items-center justify-center"
          role="status"
          aria-label="Loading"
        >
          <div className="flex flex-col items-center gap-5">
            <svg
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-14 h-14 text-evergreen"
              aria-hidden="true"
            >
              <motion.path
                d="M8 31V15C8 9.477 12.477 5 18 5C23.523 5 28 9.477 28 15V31"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.circle
                cx="18"
                cy="15.5"
                r="3.25"
                stroke="currentColor"
                strokeWidth="1.4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, delay: 0.35, ease: 'easeOut' }}
              />
              <motion.path
                d="M18 18.75V26M18 23.25H21.25M5 31H31"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.55, ease: 'easeOut' }}
              />
            </svg>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-evergreen/80"
            >
              Codie Sanchez
            </motion.div>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-8 font-mono text-[11px] uppercase tracking-[0.14em] text-evergreen/65 hover:text-evergreen transition-colors px-4 py-2"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
