import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, ArrowUpRight } from 'lucide-react';
import type { CaseStudyItem, InsightItem } from '../data/siteData';

export const ContactModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Performance Marketing & Digital Ads');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-[540px] rounded-3xl bg-white text-[var(--text-ink)] p-6 sm:p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full border border-[var(--border-light)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-ink)] cursor-pointer"
        >
          <X size={16} />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle2 size={42} className="text-[var(--blue)] mx-auto mb-4" />
            <h3 className="font-display font-bold text-[26px]">Inquiry Received</h3>
            <p className="text-[15px] text-[var(--text-muted)] mt-2">
              Thanks {name || 'there'} — we&apos;ll review your goals and reach out at {email || 'your email'}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="btn-blue-primary mt-6"
            >
              <span>Done</span>
            </button>
          </div>
        ) : (
          <>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--blue)]">
              Start a Project
            </span>
            <h3 className="font-display font-bold text-[28px] mt-1">
              Multiply Your Growth.
            </h3>
            <p className="text-[14px] text-[var(--text-muted)] mt-1">
              Tell us about your website, SEO goals, or paid advertising plans.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="mt-6 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-medium text-[var(--text-muted)] mb-1">
                    Name
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-[var(--border-light)] px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[var(--blue)]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[var(--text-muted)] mb-1">
                    Work Email
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-[var(--border-light)] px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[var(--blue)]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[var(--text-muted)] mb-1">
                  Primary Service
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-light)] px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[var(--blue)]"
                >
                  <option>Performance Marketing &amp; Digital Ads</option>
                  <option>Technical SEO &amp; Organic Growth</option>
                  <option>Social Media Marketing</option>
                  <option>Graphic Design &amp; Brand Creative</option>
                  <option>Website Design &amp; Development</option>
                  <option>Conversion Rate Optimisation (CRO)</option>
                  <option>Full-Funnel Growth Retainer</option>
                </select>
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[var(--text-muted)] mb-1">
                  Project Details
                </label>
                <textarea
                  required
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share your website URL, current channels, and target outcomes..."
                  className="w-full rounded-xl border border-[var(--border-light)] px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[var(--blue)]"
                />
              </div>

              <button type="submit" className="btn-blue-primary w-full justify-center">
                <span>Send Inquiry</span>
                <ArrowUpRight size={16} />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export const CaseModal: React.FC<{
  study: CaseStudyItem | null;
  onClose: () => void;
  onOpenContact: () => void;
}> = ({ study, onClose, onOpenContact }) => {
  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-[600px] rounded-3xl bg-white text-[var(--text-ink)] p-6 sm:p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute top-5 right-5 w-9 h-9 rounded-full border border-[var(--border-light)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-ink)] cursor-pointer"
        >
          <X size={16} />
        </button>

        <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--blue)]">
          {study.industry}
        </span>
        <h3 className="font-display font-bold text-[28px] mt-1">{study.title}</h3>
        <p className="text-[13px] text-[var(--text-muted)] mt-1">{study.servicesUsed}</p>

        <div className="mt-6 space-y-4">
          <div className="p-4 rounded-2xl bg-[var(--bg-offwhite)] border border-[var(--border-light)]">
            <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--blue)] mb-1">
              Challenge
            </div>
            <p className="text-[14.5px] text-[var(--text-ink)]">{study.challenge}</p>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg-offwhite)] border border-[var(--border-light)]">
            <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--blue)] mb-1">
              GrowthDigitalX Execution
            </div>
            <p className="text-[14.5px] text-[var(--text-ink)]">{study.solution}</p>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-[var(--border-light)] flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
            {study.metricsStatus}
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenContact();
            }}
            className="btn-blue-primary !py-2.5 !px-5"
          >
            <span>Build Similar Strategy</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export const InsightModal: React.FC<{
  item: InsightItem | null;
  onClose: () => void;
  onOpenContact: () => void;
}> = ({ item, onClose, onOpenContact }) => {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-[580px] rounded-3xl bg-white text-[var(--text-ink)] p-6 sm:p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close article"
          className="absolute top-5 right-5 w-9 h-9 rounded-full border border-[var(--border-light)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-ink)] cursor-pointer"
        >
          <X size={16} />
        </button>

        <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--blue)]">
          {item.number} · {item.category} · {item.readTime}
        </span>
        <h3 className="font-display font-bold text-[26px] sm:text-[30px] mt-2 leading-tight">
          {item.title}
        </h3>
        <p className="text-[15px] text-[var(--text-muted)] mt-4 leading-relaxed">
          {item.excerpt}
        </p>
        <p className="text-[15px] text-[var(--text-muted)] mt-3 leading-relaxed">
          When paid media, graphic creative, technical SEO, and landing page UX are engineered together, every click and organic impression compounds into lower acquisition cost and higher conversion efficiency.
        </p>

        <div className="mt-7 pt-5 border-t border-[var(--border-light)] flex justify-end">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenContact();
            }}
            className="btn-blue-primary !py-2.5 !px-5"
          >
            <span>Discuss This Strategy</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};
