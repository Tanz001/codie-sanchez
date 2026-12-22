import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45, mass: 0.2 });
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.4 });

  useEffect(() => {
    const mqPointer = window.matchMedia('(pointer: fine)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mqPointer.matches || mqMotion.matches) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      const cursorEl = target.closest('[data-cursor]') as HTMLElement | null;
      const interactiveEl = target.closest('a, button, input[type="range"], [role="button"]');

      if (cursorEl && cursorEl.dataset.cursor) {
        setLabel(cursorEl.dataset.cursor);
        setHovered(true);
      } else if (interactiveEl) {
        setLabel('');
        setHovered(true);
      } else {
        setLabel('');
        setHovered(false);
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
      {/* Subtle ring with optional label */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: label ? 64 : hovered ? 40 : 28,
          height: label ? 64 : hovered ? 40 : 28,
          opacity: visible ? 1 : 0,
          backgroundColor: label ? 'rgba(15, 61, 50, 0.92)' : 'rgba(232, 163, 23, 0)',
          borderColor: label ? 'rgba(232, 163, 23, 0.8)' : hovered ? 'rgba(232, 163, 23, 0.7)' : 'rgba(232, 163, 23, 0.42)',
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 rounded-full border flex items-center justify-center"
      >
        {label && (
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ivory font-medium">
            {label}
          </span>
        )}
      </motion.div>
      {/* Amber center dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: label ? 0 : hovered ? 0.65 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-amber"
      />
    </div>
  );
}
