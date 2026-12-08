import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StatItem {
  id: string;
  target: number;
  suffix: string;
  padZero?: boolean;
  label: string;
  sublabel: string;
}

const STATS: StatItem[] = [
  {
    id: 'stat-disciplines',
    target: 7,
    suffix: '',
    padZero: true,
    label: 'Core Growth Disciplines',
    sublabel: 'Paid Ads · SEO · Social · Design · Web · CRO · Analytics',
  },
  {
    id: 'stat-funnel',
    target: 360,
    suffix: '°',
    label: 'Full-Funnel Architecture',
    sublabel: 'Search intent to high-converting landing UX',
  },
  {
    id: 'stat-data',
    target: 100,
    suffix: '%',
    label: 'Data-Backed Decisions',
    sublabel: 'Server-side tracking & transparent attribution',
  },
  {
    id: 'stat-stages',
    target: 5,
    suffix: '×',
    label: 'Compounding Execution Stages',
    sublabel: 'Audit · Architect · Create · Optimise · Scale',
  },
];

export const StatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      gsap.from('.stat-card-anim', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          once: true,
        },
      });

      STATS.forEach((stat) => {
        const numEl = el.querySelector<HTMLElement>(`[data-stat-id="${stat.id}"]`);
        if (!numEl) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: stat.target,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
          onUpdate: () => {
            const rounded = Math.round(counter.val);
            const formatted =
              stat.padZero && rounded < 10 ? `0${rounded}` : String(rounded);
            numEl.textContent = `${formatted}${stat.suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="arch-grid-dark text-white py-20 lg:py-24 relative overflow-hidden border-y border-white/10"
    >
      {/* Subtle Cobalt Blue Radial Glow */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[720px] h-[260px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(7, 85, 245, 0.24) 0%, transparent 72%)',
          filter: 'blur(40px)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
          <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11.5px] uppercase tracking-[0.16em] text-[#5D98FF]">
            <span className="w-2 h-2 rounded-full bg-[#0755F5]" />
            <span>Performance Snapshot · GrowthDigitalX</span>
          </div>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-white/45">
            Built for Measurable Scale
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS.map((stat) => (
            <div
              key={stat.id}
              className="stat-card-anim group rounded-2xl bg-[#1e1e22]/85 backdrop-blur-sm border border-white/10 p-6 sm:p-7 hover:border-[#0755F5] transition-colors duration-300"
            >
              <div
                data-stat-id={stat.id}
                className="font-display font-bold text-[44px] sm:text-[52px] leading-none tracking-[-0.04em] text-white group-hover:text-[#5D98FF] transition-colors"
              >
                {stat.padZero && stat.target < 10 ? `0${stat.target}` : stat.target}
                {stat.suffix}
              </div>

              <div className="font-display font-semibold text-[17px] text-white mt-4">
                {stat.label}
              </div>

              <p className="text-[13px] text-white/60 mt-1.5 leading-relaxed">
                {stat.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
