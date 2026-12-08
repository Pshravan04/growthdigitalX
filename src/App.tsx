import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { CaseStudyItem, InsightItem } from './data/siteData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsSection } from './components/StatsSection';
import { ServicesSection } from './components/ServicesSection';
import { SeoEngineSection } from './components/SeoEngineSection';
import { WorkSection } from './components/WorkSection';
import { ProcessSection } from './components/ProcessSection';
import { InsightsAndFaqSection } from './components/InsightsAndFaqSection';
import { FooterSection } from './components/FooterSection';
import { CaseModal, ContactModal, InsightModal } from './components/Modals';
import { BlueXCursorTrail } from './components/BlueXCursorTrail';
import { GrowthDigitalXLoader } from './components/loader/GrowthDigitalXLoader';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedStudy, setSelectedStudy] = useState<CaseStudyItem | null>(null);
  const [selectedInsight, setSelectedInsight] = useState<InsightItem | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -72 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-white)] text-[var(--text-ink)]">
      <GrowthDigitalXLoader />
      <BlueXCursorTrail />
      <Navbar
        onNavigate={scrollToSection}
        onOpenContact={() => setContactOpen(true)}
      />

      <main>
        <Hero
          onOpenContact={() => setContactOpen(true)}
          onNavigate={scrollToSection}
          onExploreServices={() => scrollToSection('services')}
        />

        <StatsSection />

        <ServicesSection onOpenContact={() => setContactOpen(true)} />

        <SeoEngineSection onOpenContact={() => setContactOpen(true)} />

        <WorkSection onSelectStudy={(study) => setSelectedStudy(study)} />

        <ProcessSection />

        <InsightsAndFaqSection
          onSelectInsight={(item) => setSelectedInsight(item)}
          onOpenContact={() => setContactOpen(true)}
        />
      </main>

      <FooterSection
        onNavigate={scrollToSection}
        onOpenContact={() => setContactOpen(true)}
      />

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
      <CaseModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onOpenContact={() => setContactOpen(true)}
      />
      <InsightModal
        item={selectedInsight}
        onClose={() => setSelectedInsight(null)}
        onOpenContact={() => setContactOpen(true)}
      />
    </div>
  );
}

export default App;
