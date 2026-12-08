import React, { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface InteractiveXDividerProps {
  labelLeft: string;
  labelRight: string;
  variant?: 'white-blue' | 'white-black' | 'black-white' | 'blue-white';
}

export const InteractiveXDivider: React.FC<InteractiveXDividerProps> = ({
  labelLeft,
  labelRight,
  variant = 'white-blue',
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const xNodeRef = useRef<HTMLDivElement | null>(null);
  const gradId = useId().replace(/:/g, '');

  useEffect(() => {
    const wrap = wrapRef.current;
    const path = pathRef.current;
    const xNode = xNodeRef.current;
    if (!wrap || !path || !xNode) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      gsap.fromTo(
        xNode,
        { xPercent: -120, rotation: -180 },
        {
          xPercent: 120,
          rotation: 180,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 92%',
            end: 'bottom 12%',
            scrub: 0.7,
          },
        }
      );
    }, wrapRef);

    const onPointerMove = (e: MouseEvent) => {
      if (prefersReduced) return;
      const rect = wrap.getBoundingClientRect();
      const relX = Math.max(0.05, Math.min(0.95, (e.clientX - rect.left) / rect.width));
      const relY = e.clientY - (rect.top + rect.height / 2);
      const clampedY = Math.max(-42, Math.min(42, relY * 1.15));

      const ctrlX = relX * 1000;
      const ctrlY = 50 + clampedY;

      gsap.to(path, {
        attr: { d: `M 0 50 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} 1000 50` },
        duration: 0.25,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const onPointerLeave = () => {
      if (prefersReduced) return;
      gsap.to(path, {
        attr: { d: 'M 0 50 Q 500 50 1000 50' },
        duration: 0.9,
        ease: 'elastic.out(1, 0.32)',
        overwrite: 'auto',
      });
    };

    wrap.addEventListener('mousemove', onPointerMove, { passive: true });
    wrap.addEventListener('mouseleave', onPointerLeave);

    return () => {
      wrap.removeEventListener('mousemove', onPointerMove);
      wrap.removeEventListener('mouseleave', onPointerLeave);
      ctx.revert();
    };
  }, []);

  // 2-Color Faded Section Transitions
  const backgroundGradient =
    variant === 'white-black'
      ? 'linear-gradient(180deg, #faf7f5 0%, rgba(7, 85, 245, 0.14) 48%, #161618 100%)'
      : variant === 'black-white'
        ? 'linear-gradient(180deg, #161618 0%, rgba(7, 85, 245, 0.18) 52%, #faf7f5 100%)'
        : variant === 'blue-white'
          ? 'linear-gradient(180deg, #faf7f5 0%, rgba(7, 85, 245, 0.14) 50%, #faf7f5 100%)'
          : 'linear-gradient(180deg, #faf7f5 0%, rgba(7, 85, 245, 0.12) 50%, #faf7f5 100%)';

  const labelColor =
    variant === 'black-white' || variant === 'white-black'
      ? 'text-[#6b7280]'
      : 'text-[#5e5e63]';

  return (
    <div
      ref={wrapRef}
      style={{ background: backgroundGradient }}
      className={`relative w-full py-12 sm:py-16 overflow-hidden select-none cursor-ns-resize ${labelColor}`}
    >
      {/* Soft 2-Color Center Radial Glow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[140px] rounded-full pointer-events-none opacity-65"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(7, 85, 245, 0.22) 0%, rgba(29, 29, 31, 0.06) 55%, transparent 80%)',
          filter: 'blur(24px)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Telemetry Labels */}
        <div className="flex items-center justify-between text-[10.5px] font-mono-tech uppercase tracking-[0.16em] mb-1 opacity-85">
          <span>{labelLeft}</span>
          <span className="hidden sm:inline text-[#0755F5] font-medium">Pluck or Scroll</span>
          <span>{labelRight}</span>
        </div>

        {/* 2-Color Faded Elastic SVG String + Scroll-Scrubbed Cobalt X */}
        <div className="relative h-[64px] flex items-center justify-center">
          <svg
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
            className="w-full h-full overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0755F5" stopOpacity="0" />
                <stop offset="28%" stopColor="#0755F5" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#2b6eff" stopOpacity="0.9" />
                <stop offset="72%" stopColor="#1d1d1f" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#1d1d1f" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              ref={pathRef}
              d="M 0 50 Q 500 50 1000 50"
              stroke={`url(#${gradId})`}
              strokeWidth="1.75"
            />
          </svg>

          {/* Scrubbed Rotating Cobalt X Node */}
          <div
            ref={xNodeRef}
            className="absolute w-9 h-9 rounded-full bg-[#0755F5] text-white flex items-center justify-center shadow-[0_0_24px_rgba(7,85,245,0.45)] pointer-events-none"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M2.5 2.5L11.5 11.5M11.5 2.5L2.5 11.5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
