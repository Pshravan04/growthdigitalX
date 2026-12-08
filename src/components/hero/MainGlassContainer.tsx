import React from 'react';
import { BlueGlassComposition } from './BlueGlassComposition';

interface MainGlassContainerProps {
  onNavigate: (id: string) => void;
  onOpenContact: () => void;
  compositionRef: React.RefObject<HTMLDivElement | null>;
  brandingRef: React.RefObject<HTMLDivElement | null>;
}

export const MainGlassContainer: React.FC<MainGlassContainerProps> = ({
  onNavigate,
  onOpenContact,
  compositionRef,
  brandingRef,
}) => {
  return (
    <div
      className="hero-main-card relative z-10 w-[92vw] sm:w-[85vw] lg:w-[83vw] max-w-[1250px] lg:aspect-[1.62/1] min-h-[460px] rounded-[24px] overflow-hidden flex flex-col justify-between px-7 sm:px-10 lg:px-12 py-7 sm:py-8"
      style={{
        backgroundColor: 'rgba(250, 245, 244, 0.84)',
        backdropFilter: 'blur(26px)',
        WebkitBackdropFilter: 'blur(26px)',
        border: '1px solid rgba(255, 255, 255, 0.78)',
        boxShadow:
          'inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 28px 75px -22px rgba(0, 59, 203, 0.22)',
      }}
    >
      {/* Internal Minimal Navigation */}
      <header className="relative z-30 flex items-center justify-between">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          className="hero-nav-item font-display font-semibold text-[13px] sm:text-[14px] tracking-[1px] uppercase text-[#1d1d1f] hover:opacity-75 transition-opacity"
        >
          CRUNCHY
        </a>

        <nav className="flex items-center gap-6 sm:gap-9 text-[12px] font-normal text-[#1d1d1f]" aria-label="Primary">
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="hero-nav-item relative group cursor-pointer hover:opacity-75 transition-opacity"
          >
            <span>about us</span>
            <span className="block h-[1px] w-0 bg-[#1d1d1f] transition-all duration-300 group-hover:w-full" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="hero-nav-item relative group cursor-pointer hover:opacity-75 transition-opacity"
          >
            <span>equipment</span>
            <span className="block h-[1px] w-0 bg-[#1d1d1f] transition-all duration-300 group-hover:w-full" />
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            className="hero-nav-item relative group cursor-pointer hover:opacity-75 transition-opacity"
          >
            <span>contacts</span>
            <span className="block h-[1px] w-0 bg-[#1d1d1f] transition-all duration-300 group-hover:w-full" />
          </button>
        </nav>
      </header>

      {/* Asymmetric Content + Right Signature Blue Glass Panels */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6 lg:py-0">
        {/* Left Content Area */}
        <div className="lg:col-span-5 relative z-30 flex flex-col justify-center">
          <h1 className="font-display font-semibold text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.08] tracking-[0.02em] uppercase text-[#1d1d1f]">
            <span className="hero-heading-line block">Welcome to our</span>
            <span className="hero-heading-line block">sound studio</span>
          </h1>

          <div className="hero-desc-group mt-8 sm:mt-10 space-y-3.5 text-[12px] sm:text-[13px] leading-[1.5] text-[#4a4a50] max-w-[260px]">
            <p>We create clean, rich, and professional sound for your projects.</p>
            <p>
              Recording, mixing, and mastering - everything you need to bring your musical and audiovisual ideas to life.
            </p>
          </div>

          <div className="hero-cta-wrap mt-7">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center justify-center min-w-[92px] px-6 py-2 rounded-full bg-[#1d1d1f] text-white text-[11.5px] font-normal tracking-[0.02em] hover:scale-[1.04] hover:bg-[#0755F5] hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              sign up
            </button>
          </div>
        </div>

        {/* Right Side: 4 Translucent Blue Glass Panels */}
        <div className="lg:col-span-7 relative z-20 h-full flex items-center justify-center">
          <BlueGlassComposition
            compositionRef={compositionRef}
            brandingRef={brandingRef}
          />
        </div>
      </div>
    </div>
  );
};
