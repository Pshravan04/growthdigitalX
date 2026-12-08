import React from 'react';
import { ThreeFlutedGasCanvas } from './ThreeFlutedGasCanvas';

interface BlueGlassCompositionProps {
  compositionRef: React.RefObject<HTMLDivElement | null>;
  brandingRef: React.RefObject<HTMLDivElement | null>;
}

export const BlueGlassComposition: React.FC<BlueGlassCompositionProps> = ({
  compositionRef,
  brandingRef,
}) => {
  return (
    <div
      ref={compositionRef}
      className="hidden lg:block absolute inset-y-0 right-0 w-[50%] overflow-hidden select-none"
    >
      {/* Real-Time Three.js GLSL Fluted Glass + Gaseous Cobalt Cloud */}
      <ThreeFlutedGasCanvas className="absolute inset-0" />

      {/* Central Wordmark Floating Above Fluted Glass Shader */}
      <div
        ref={brandingRef}
        className="hero-central-brand absolute inset-0 z-20 flex items-center justify-center pl-[14%] pointer-events-none"
      >
        <span className="font-display font-semibold text-[28px] xl:text-[34px] tracking-[0.16em] uppercase text-white drop-shadow-sm">
          GROWTHDIGITALX
        </span>
      </div>

      {/* Three Subtle Floating Descriptive Labels */}
      <div className="hero-floating-label absolute left-[22%] bottom-[24%] z-20 text-[11px] leading-[1.3] text-white/95 font-normal pointer-events-none">
        Technical SEO
        <br />
        &amp; search authority
      </div>

      <div className="hero-floating-label absolute left-[42%] top-[23%] z-20 text-[11px] leading-[1.3] text-white/95 font-normal pointer-events-none">
        Performance ads
        <br />
        &amp; creative scale
      </div>

      <div className="hero-floating-label absolute right-[12%] bottom-[15%] z-20 text-[11px] leading-[1.3] text-white/95 font-normal pointer-events-none">
        Custom web &amp;
        <br />
        brand systems
      </div>
    </div>
  );
};
