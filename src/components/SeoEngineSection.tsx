import React, { useState } from 'react';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { SEO_PILLARS } from '../data/siteData';

interface SeoEngineSectionProps {
  onOpenContact: () => void;
}

export const SeoEngineSection: React.FC<SeoEngineSectionProps> = ({ onOpenContact }) => {
  const [activeTab, setActiveTab] = useState(0);
  const pillar = SEO_PILLARS[activeTab];

  return (
    <section id="seo" className="arch-grid-dark text-white py-24 lg:py-32 relative overflow-hidden">
      {/* Subtle Blue glow */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-0 w-[640px] h-[280px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at top, rgba(0, 87, 255, 0.22), transparent 70%)',
        }}
      />

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-mono-tech text-[12px] uppercase tracking-[0.14em] text-[var(--blue-bright)]">
              02 // SEO &amp; Organic Search Architecture
            </span>
            <h2 className="font-display font-bold text-[36px] sm:text-[50px] leading-[1.05] tracking-[-0.03em] mt-3">
              Search Authority Built Into{' '}
              <span className="text-[var(--blue-bright)]">Every Pixel.</span>
            </h2>
          </div>
          <p className="text-[16px] text-[var(--text-muted-dark)] max-w-[460px]">
            Most agencies bolt SEO on as an afterthought. We engineer technical SEO, search intent, and conversion UX together so organic traffic compounds alongside paid ads.
          </p>
        </div>

        {/* Interactive 3-Pillar Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-3">
            {SEO_PILLARS.map((item, idx) => {
              const isSelected = idx === activeTab;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`text-left p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--blue)] border-[var(--blue)] text-white shadow-xl'
                      : 'bg-[var(--bg-charcoal)] border-[var(--border-dark)] text-white hover:border-[var(--blue-bright)]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-[0.14em] mb-2 opacity-80">
                    <span>{item.code}</span>
                    <span>{isSelected ? 'ACTIVE' : 'SELECT'}</span>
                  </div>
                  <div className="font-display font-semibold text-[22px]">{item.title}</div>
                  <p className={`text-[13.5px] mt-1.5 ${isSelected ? 'text-white/90' : 'text-[var(--text-muted-dark)]'}`}>
                    {item.telemetryLabel}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Interactive Diagnostic Card */}
          <div className="lg:col-span-7 rounded-3xl bg-[var(--bg-charcoal)] border border-[var(--border-dark)] p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            {/* Giant subtle X watermark */}
            <div
              className="absolute -right-8 -bottom-12 font-display font-bold text-[240px] leading-none text-white/[0.03] pointer-events-none select-none"
              aria-hidden="true"
            >
              X
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="font-mono-tech text-[12px] uppercase tracking-[0.14em] text-[var(--blue-bright)]">
                  {pillar.code} · {pillar.title}
                </span>
                <span className="px-3 py-1 rounded-full border border-white/15 text-[11px] font-mono-tech text-white/75">
                  {pillar.telemetryLabel}
                </span>
              </div>

              <h3 className="font-display font-bold text-[28px] sm:text-[34px] leading-tight">
                {pillar.headline}
              </h3>

              <p className="text-[16px] text-[var(--text-muted-dark)] mt-4 leading-relaxed max-w-[600px]">
                {pillar.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-8">
                {pillar.checklist.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.04] border border-white/10"
                  >
                    <CheckCircle2 size={17} className="text-[var(--blue-bright)] shrink-0 mt-0.5" />
                    <span className="text-[14px] text-white/90 leading-snug">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 relative z-10">
              <span className="text-[13px] text-[var(--text-muted-dark)]">
                Want a technical SEO &amp; conversion audit of your current site?
              </span>
              <button type="button" onClick={onOpenContact} className="btn-blue-primary !py-3 !px-5">
                <span>Book SEO Audit</span>
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
