import { useEffect, useState } from 'react';

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2px] z-[80] pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <div
        className="h-full bg-evergreen relative origin-left transition-transform duration-75"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
      <div
        className="fixed top-0 w-2.5 h-[2px] bg-amber transition-all duration-75"
        style={{
          left: `calc(${progress}% - 10px)`,
          opacity: progress > 1 ? 1 : 0,
        }}
      />
    </div>
  );
}
