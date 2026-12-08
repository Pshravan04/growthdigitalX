import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              end: 'center 45%',
              scrub: 0.7,
            },
          }
        );
      }

      gsap.from('.process-step-card', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="arch-grid-dark text-white py-24 lg:py-32">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-mono-tech text-[12px] uppercase tracking-[0.14em] text-[var(--blue-bright)]">
              04 // The GrowthDigitalX Framework
            </span>
            <h2 className="font-display font-bold text-[36px] sm:text-[50px] leading-[1.05] tracking-[-0.03em] mt-3">
              From First Audit to{' '}
              <span className="text-[var(--blue-bright)]">Compounding Scale.</span>
            </h2>
          </div>
          <p className="text-[16px] text-[var(--text-muted-dark)] max-w-[440px]">
            A disciplined 5-stage operating system connecting technical SEO, creative production, web engineering, and paid media.
          </p>
        </div>

        {/* Scroll-driven Electric Blue Progress Line */}
        <div className="hidden lg:block relative h-[2px] bg-white/10 mb-10 overflow-hidden">
          <div
            ref={lineRef}
            className="absolute inset-y-0 left-0 right-0 bg-[var(--blue)] origin-left"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="process-step-card rounded-2xl bg-[var(--bg-charcoal)] border border-[var(--border-dark)] p-6 hover:border-[var(--blue-bright)] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--blue-bright)]">
                    {step.phase}
                  </span>
                  <span className="font-display font-bold text-[24px] text-white/25">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-[20px] text-white">{step.title}</h3>
                <p className="text-[13.5px] text-[var(--text-muted-dark)] mt-3 leading-relaxed">
                  {step.description}
                </p>
              </div>
              <div className="mt-6 h-[2px] w-8 bg-[var(--blue)] rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
