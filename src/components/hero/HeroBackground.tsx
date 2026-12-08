import React from 'react';

interface HeroBackgroundProps {
  glowRef: React.RefObject<HTMLDivElement | null>;
  streaksRef: React.RefObject<HTMLDivElement | null>;
}

export const HeroBackground: React.FC<HeroBackgroundProps> = ({ glowRef, streaksRef }) => {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ backgroundColor: '#FAF5F4' }}
      aria-hidden="true"
    >
      {/* Layered Electric-Blue Atmospheric Glow dominating right & bottom */}
      <div
        ref={glowRef}
        className="hero-bg-glow absolute -right-[10%] -bottom-[18%] w-[85vw] h-[85vh] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 60% 55%, #0755F5 0%, #003BCB 32%, rgba(118, 169, 255, 0.55) 58%, rgba(250, 245, 244, 0) 80%)',
          filter: 'blur(56px)',
        }}
      />

      {/* Secondary Soft Upper-Right Atmospheric Blue Diffusion */}
      <div
        className="hero-bg-glow absolute right-[4%] top-[6%] w-[46vw] h-[56vh] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(118, 169, 255, 0.5) 0%, rgba(7, 85, 245, 0.25) 45%, rgba(250, 245, 244, 0) 76%)',
          filter: 'blur(48px)',
        }}
      />

      {/* Vertical Blue Light Streaks */}
      <div ref={streaksRef} className="absolute inset-0 grid grid-cols-6 opacity-55">
        {[0, 1, 2, 3, 4, 5].map((idx) => (
          <div
            key={idx}
            className="h-full border-l border-white/35"
            style={{
              background:
                idx >= 2
                  ? 'linear-gradient(90deg, rgba(118,169,255,0.28) 0%, rgba(7,85,245,0.06) 45%, rgba(255,255,255,0.14) 100%)'
                  : 'linear-gradient(90deg, rgba(255,255,255,0.22) 0%, transparent 60%)',
            }}
          />
        ))}
      </div>
    </div>
  );
};
