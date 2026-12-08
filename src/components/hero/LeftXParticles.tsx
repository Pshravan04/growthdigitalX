import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const X_PARTICLES = [
  { id: 'xp-1', x: '7%', y: '17%', size: 15, opacity: 0.36, rotate: 12, depth: 18 },
  { id: 'xp-2', x: '22%', y: '13%', size: 10, opacity: 0.24, rotate: -18, depth: 10 },
  { id: 'xp-3', x: '37%', y: '21%', size: 13, opacity: 0.3, rotate: 24, depth: 14 },
  { id: 'xp-4', x: '13%', y: '31%', size: 9, opacity: 0.22, rotate: 45, depth: 8 },
  { id: 'xp-5', x: '43%', y: '12%', size: 17, opacity: 0.28, rotate: -10, depth: 20 },
  { id: 'xp-6', x: '4%', y: '54%', size: 12, opacity: 0.26, rotate: 15, depth: 12 },
  { id: 'xp-7', x: '9%', y: '72%', size: 15, opacity: 0.32, rotate: -22, depth: 16 },
  { id: 'xp-8', x: '28%', y: '76%', size: 10, opacity: 0.24, rotate: 30, depth: 11 },
  { id: 'xp-9', x: '42%', y: '68%', size: 13, opacity: 0.28, rotate: -14, depth: 15 },
];

export const LeftXParticles: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const watermarkRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.left-x-particle').forEach((el, idx) => {
        gsap.to(el, {
          y: idx % 2 === 0 ? -12 : 12,
          x: idx % 3 === 0 ? 7 : -7,
          rotation: `+=${idx % 2 === 0 ? 18 : -18}`,
          duration: 3.4 + (idx % 4) * 0.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, containerRef);

    const setters = X_PARTICLES.map((p) => {
      const el = container.querySelector<HTMLElement>(`[data-pid="${p.id}"]`);
      if (!el) return null;
      return {
        depth: p.depth,
        qx: gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3.out' }),
        qy: gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power3.out' }),
      };
    });

    const wmX = watermarkRef.current
      ? gsap.quickTo(watermarkRef.current, 'x', { duration: 1.0, ease: 'power3.out' })
      : null;
    const wmY = watermarkRef.current
      ? gsap.quickTo(watermarkRef.current, 'y', { duration: 1.0, ease: 'power3.out' })
      : null;

    const onMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      setters.forEach((s) => {
        if (!s) return;
        s.qx(nx * s.depth);
        s.qy(ny * s.depth);
      });
      wmX?.(nx * 14);
      wmY?.(ny * 10);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-y-0 left-0 w-full lg:w-[50%] pointer-events-none overflow-hidden z-10"
      aria-hidden="true"
    >
      {/* Subtle Architectural Grid fading softly into #FAF5F4 */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(rgba(29, 29, 31, 0.11) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          maskImage: 'radial-gradient(ellipse at 35% 45%, black 30%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 35% 45%, black 30%, transparent 78%)',
        }}
      />

      {/* Sculptural Outline "X" Architectural Watermark */}
      <svg
        ref={watermarkRef}
        viewBox="0 0 360 360"
        className="absolute -left-16 top-[12%] w-[360px] sm:w-[430px] h-[360px] sm:h-[430px] opacity-[0.06]"
        fill="none"
      >
        <path
          d="M40 40L320 320M320 40L40 320"
          stroke="#0755F5"
          strokeWidth="36"
          strokeLinecap="round"
        />
      </svg>

      {/* Floating Cobalt Blue "X" Micro-Particles */}
      {X_PARTICLES.map((p) => (
        <div
          key={p.id}
          data-pid={p.id}
          className="left-x-particle absolute"
          style={{
            left: p.x,
            top: p.y,
            opacity: p.opacity,
            transform: `rotate(${p.rotate}deg)`,
          }}
        >
          <svg width={p.size} height={p.size} viewBox="0 0 16 16" fill="none">
            <path
              d="M2.5 2.5L13.5 13.5M13.5 2.5L2.5 13.5"
              stroke="#0755F5"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </div>
  );
};
