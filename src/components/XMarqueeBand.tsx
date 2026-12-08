import React from 'react';

const ITEMS = [
  'PERFORMANCE MARKETING',
  'TECHNICAL SEO',
  'PAID DIGITAL ADS',
  'GRAPHIC DESIGN',
  'WEBSITE DEVELOPMENT',
  'SOCIAL MEDIA GROWTH',
  'CONVERSION OPTIMISATION',
];

export const XMarqueeBand: React.FC = () => {
  return (
    <div className="bg-[var(--bg-black)] text-white py-5 border-y border-[var(--border-dark)] overflow-hidden gdx-marquee-wrap select-none">
      <div className="gdx-marquee-track items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center">
            {ITEMS.map((item) => (
              <div key={`${dup}-${item}`} className="flex items-center">
                <span className="font-display font-semibold text-[15px] sm:text-[17px] tracking-[0.14em] px-6 whitespace-nowrap">
                  {item}
                </span>
                <span
                  className="font-display font-bold text-[18px] text-[var(--blue-bright)]"
                  aria-hidden="true"
                >
                  ×
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
