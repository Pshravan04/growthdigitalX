import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, type CaseStudyItem } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

interface WorkSectionProps {
  onSelectStudy: (study: CaseStudyItem) => void;
}

const CaseArtwork: React.FC<{ type: CaseStudyItem['visualType'] }> = ({ type }) => {
  return (
    <div className="relative w-full h-[220px] sm:h-[250px] rounded-2xl bg-[var(--bg-black)] overflow-hidden flex items-center justify-center">
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 75% 25%, rgba(0, 87, 255, 0.35), transparent 58%)',
        }}
      />

      {type === 'ads' && (
        <svg viewBox="0 0 320 180" className="relative z-10 w-[84%] h-[84%]" fill="none" aria-hidden="true">
          <path d="M24 140 L92 104 L152 118 L216 58 L292 32" stroke="#0057ff" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M24 140 L92 104 L152 118 L216 58 L292 32 L292 155 L24 155 Z" fill="#0057ff" fillOpacity="0.18" />
          {[24, 92, 152, 216, 292].map((x, idx) => {
            const ys = [140, 104, 118, 58, 32];
            return <circle key={x} cx={x} cy={ys[idx]} r="5.5" fill="#ffffff" stroke="#0057ff" strokeWidth="2.5" />;
          })}
        </svg>
      )}

      {type === 'seo' && (
        <svg viewBox="0 0 320 180" className="relative z-10 w-[82%] h-[82%]" fill="none" aria-hidden="true">
          {[40, 82, 124, 166, 208, 250].map((x, idx) => {
            const heights = [42, 64, 54, 94, 118, 138];
            const h = heights[idx];
            return (
              <rect
                key={x}
                x={x}
                y={156 - h}
                width="26"
                height={h}
                rx="4"
                fill={idx >= 4 ? '#0057ff' : 'rgba(255,255,255,0.16)'}
                stroke={idx >= 4 ? '#3b82f6' : 'rgba(255,255,255,0.28)'}
              />
            );
          })}
        </svg>
      )}

      {type === 'web' && (
        <svg viewBox="0 0 320 180" className="relative z-10 w-[84%] h-[84%]" fill="none" aria-hidden="true">
          <rect x="28" y="24" width="264" height="132" rx="10" stroke="rgba(255,255,255,0.3)" />
          <line x1="28" y1="50" x2="292" y2="50" stroke="rgba(255,255,255,0.2)" />
          <circle cx="46" cy="37" r="3.5" fill="#0057ff" />
          <circle cx="58" cy="37" r="3.5" fill="rgba(255,255,255,0.4)" />
          <path d="M90 76 L142 128 M142 76 L90 128" stroke="#0057ff" strokeWidth="8" strokeLinecap="round" />
          <rect x="172" y="78" width="94" height="14" rx="4" fill="rgba(255,255,255,0.85)" />
          <rect x="172" y="102" width="68" height="10" rx="4" fill="rgba(255,255,255,0.35)" />
        </svg>
      )}

      {type === 'social' && (
        <svg viewBox="0 0 320 180" className="relative z-10 w-[82%] h-[82%]" fill="none" aria-hidden="true">
          <circle cx="160" cy="90" r="62" stroke="rgba(255,255,255,0.22)" strokeDasharray="4 4" />
          <circle cx="160" cy="90" r="38" stroke="#0057ff" strokeWidth="2.5" />
          <circle cx="160" cy="90" r="10" fill="#0057ff" />
          <circle cx="198" cy="90" r="5" fill="#ffffff" />
          <circle cx="118" cy="44" r="5" fill="#ffffff" />
        </svg>
      )}
    </div>
  );
};

export const WorkSection: React.FC<WorkSectionProps> = ({ onSelectStudy }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      gsap.from('.work-card-3d', {
        y: 40,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleTilt = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
  };

  const resetTilt = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <section id="work" ref={sectionRef} className="bg-white py-24 lg:py-32">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-mono-tech text-[12px] uppercase tracking-[0.14em] text-[var(--blue)]">
              03 // Selected Case Studies
            </span>
            <h2 className="font-display font-bold text-[36px] sm:text-[50px] leading-[1.05] tracking-[-0.03em] text-[var(--text-ink)] mt-3">
              Systems Built for{' '}
              <span className="text-[var(--blue)]">Outcomes.</span>
            </h2>
          </div>
          <p className="text-[16px] text-[var(--text-muted)] max-w-[440px]">
            Sample blueprints showing how GrowthDigitalX combines creative, web engineering, SEO, and paid media into measurable growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {CASE_STUDIES.map((cs) => (
            <article
              key={cs.id}
              onMouseMove={handleTilt}
              onMouseLeave={resetTilt}
              onClick={() => onSelectStudy(cs)}
              className="work-card-3d tilt-card-3d rounded-3xl bg-[var(--bg-offwhite)] border border-[var(--border-light)] p-5 sm:p-7 hover:border-[var(--blue)] hover:shadow-xl cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <CaseArtwork type={cs.visualType} />

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--blue)]">
                    {cs.industry}
                  </span>
                  <span className="text-[12px] text-[var(--text-muted)]">{cs.servicesUsed}</span>
                </div>

                <h3 className="font-display font-bold text-[24px] sm:text-[26px] text-[var(--text-ink)] mt-2 group-hover:text-[var(--blue)] transition-colors">
                  {cs.title}
                </h3>

                <p className="text-[14.5px] text-[var(--text-muted)] mt-2.5 leading-relaxed">
                  {cs.solution}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-light)] flex items-center justify-between gap-4">
                <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  {cs.metricsStatus}
                </span>
                <span className="inline-flex items-center gap-1.5 font-display font-semibold text-[13.5px] text-[var(--text-ink)] group-hover:text-[var(--blue)] transition-colors shrink-0">
                  <span>Inspect</span>
                  <ArrowUpRight size={15} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
