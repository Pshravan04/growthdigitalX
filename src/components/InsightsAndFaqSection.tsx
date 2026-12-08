import React, { useState } from 'react';
import { Plus, ArrowUpRight } from 'lucide-react';
import { INSIGHTS, FAQS, type InsightItem } from '../data/siteData';

interface InsightsAndFaqSectionProps {
  onSelectInsight: (item: InsightItem) => void;
  onOpenContact: () => void;
}

export const InsightsAndFaqSection: React.FC<InsightsAndFaqSectionProps> = ({
  onSelectInsight,
  onOpenContact,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="insights" className="bg-white py-24 lg:py-32">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-14">
        {/* Left: SEO & Performance Insights */}
        <div className="lg:col-span-6">
          <span className="font-mono-tech text-[12px] uppercase tracking-[0.14em] text-[var(--blue)]">
            05 // SEO &amp; Growth Journal
          </span>
          <h2 className="font-display font-bold text-[34px] sm:text-[42px] leading-[1.08] tracking-[-0.03em] text-[var(--text-ink)] mt-3 mb-8">
            Perspectives on Search, Ads &amp; Conversion.
          </h2>

          <div className="divide-y divide-[var(--border-light)] border-y border-[var(--border-light)]">
            {INSIGHTS.map((article) => (
              <button
                key={article.number}
                type="button"
                onClick={() => onSelectInsight(article)}
                className="w-full py-6 text-left group flex items-start justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono-tech text-[12px] text-[var(--blue)] pt-1 shrink-0">
                    {article.number}
                  </span>
                  <div>
                    <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1">
                      {article.category} · {article.readTime}
                    </div>
                    <h3 className="font-display font-semibold text-[20px] text-[var(--text-ink)] group-hover:text-[var(--blue)] transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-[14px] text-[var(--text-muted)] mt-1.5 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-[var(--text-muted)] group-hover:text-[var(--blue)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Interactive FAQ */}
        <div id="faq" className="lg:col-span-6">
          <span className="font-mono-tech text-[12px] uppercase tracking-[0.14em] text-[var(--blue)]">
            06 // Frequently Asked Questions
          </span>
          <h2 className="font-display font-bold text-[34px] sm:text-[42px] leading-[1.08] tracking-[-0.03em] text-[var(--text-ink)] mt-3 mb-8">
            Clarity Before We Start.
          </h2>

          <div className="divide-y divide-[var(--border-light)] border-y border-[var(--border-light)]">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.number} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-start justify-between gap-4 text-left py-1.5 cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-mono-tech text-[12px] text-[var(--text-muted)]">
                        {faq.number}
                      </span>
                      <span className="font-display font-semibold text-[18px] text-[var(--text-ink)] group-hover:text-[var(--blue)] transition-colors">
                        {faq.question}
                      </span>
                    </div>
                    <span
                      className={`w-7 h-7 rounded-full border border-[var(--border-light)] flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-[var(--blue)] border-[var(--blue)] text-white rotate-45'
                          : 'text-[var(--text-ink)]'
                      }`}
                    >
                      <Plus size={15} />
                    </span>
                  </button>

                  <div
                    className="grid transition-all duration-300 ease-out"
                    style={{
                      gridTemplateRows: isOpen ? '1fr' : '0fr',
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <div className="overflow-hidden">
                      <p className="text-[14.5px] text-[var(--text-muted)] leading-relaxed pt-3 pl-8 pr-4 pb-1">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <button type="button" onClick={onOpenContact} className="btn-blue-primary">
              <span>Ask a Specific Question</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
