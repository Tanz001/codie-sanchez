import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Preloader } from './components/ui/Preloader';
import { CustomCursor } from './components/ui/CustomCursor';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { StickyMobileCta } from './components/ui/StickyMobileCta';
import { SpeakingModal } from './components/ui/SpeakingModal';

import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { BigIdea } from './components/sections/BigIdea';
import { ContrarianCase } from './components/sections/ContrarianCase';
import { SowsScreener } from './components/sections/SowsScreener';
import { DealAnalyzer } from './components/sections/DealAnalyzer';
import { HerStory } from './components/sections/HerStory';
import { Books } from './components/sections/Books';
import { OwnerScore } from './components/sections/OwnerScore';
import { Ecosystem } from './components/sections/Ecosystem';
import { Newsletter } from './components/sections/Newsletter';
import { VoicesPress } from './components/sections/VoicesPress';
import { Speaking } from './components/sections/Speaking';
import { Faq } from './components/sections/Faq';
import { FinalCta } from './components/sections/FinalCta';
import { Footer } from './components/sections/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState('Keynotes');

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
    // Refresh ScrollTrigger calculations after preloader exits
    window.setTimeout(() => ScrollTrigger.refresh(), 120);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // Initialize Lenis smooth scroll synced cleanly with GSAP ScrollTrigger
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor navigation via Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const dest = document.querySelector(href) as HTMLElement | null;
      if (!dest) return;
      e.preventDefault();
      lenis.scrollTo(dest, { offset: -20, duration: 1.05 });
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const openSpeakingModal = useCallback((topic = 'Keynotes') => {
    setModalTopic(topic);
    setModalOpen(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-ivory text-ink">
        <Preloader onComplete={handlePreloaderComplete} />
        <CustomCursor />
        <ScrollProgress />
        <Navbar />

        <main id="main-content">
          <Hero ready={heroReady} />
          <BigIdea />
          <ContrarianCase />
          <SowsScreener />
          <DealAnalyzer />
          <HerStory />
          <Books />
          <OwnerScore />
          <Ecosystem />
          <Newsletter />
          <VoicesPress />
          <Speaking onOpenModal={openSpeakingModal} />
          <Faq onOpenContact={() => openSpeakingModal('Keynotes')} />
          <FinalCta />
        </main>

        <Footer />
        <StickyMobileCta />
        <SpeakingModal
          isOpen={modalOpen}
          initialTopic={modalTopic}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
