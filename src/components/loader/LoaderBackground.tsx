import React from 'react';

interface LoaderBackgroundProps {
  bgRef: React.RefObject<HTMLDivElement | null>;
}

export const LoaderBackground: React.FC<LoaderBackgroundProps> = ({ bgRef }) => {
  return (
    <div
      ref={bgRef}
      className="loader-bg-root absolute inset-0 overflow-hidden will-change-[opacity,filter,transform]"
      style={{
        background:
          'radial-gradient(circle at 52% 48%, #397BFF 0%, #0755F5 38%, #003BCB 76%, #001B6B 100%)',
      }}
    >
      {/* Large Illuminated Blue Radial Atmosphere */}
      <div
        className="loader-bg-orb absolute -top-[20%] -right-[12%] w-[75vw] h-[75vw] rounded-full opacity-70"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, #78AFFF 0%, rgba(57, 123, 255, 0.45) 40%, rgba(0, 59, 203, 0) 75%)',
          filter: 'blur(64px)',
        }}
      />

      <div
        className="loader-bg-orb absolute -bottom-[24%] -left-[10%] w-[68vw] h-[68vw] rounded-full opacity-60"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, #0755F5 0%, rgba(0, 59, 203, 0.5) 45%, rgba(0, 27, 107, 0) 78%)',
          filter: 'blur(72px)',
        }}
      />

      {/* Soft Diagonal Light Reflection */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            'linear-gradient(125deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 42%, rgba(120,175,255,0.22) 100%)',
        }}
      />

      {/* Subtle Atmospheric Film Grain */}
      <div
        className="absolute inset-0 opacity-[0.045] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Smooth Transition Layer to #FAF5F4 White when X turns Blue */}
      <div
        className="loader-white-layer absolute inset-0 opacity-0 pointer-events-none"
        style={{ backgroundColor: '#FAF5F4' }}
      />
    </div>
  );
};
