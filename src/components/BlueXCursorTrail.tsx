import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  rotation: number;
  vRot: number;
  life: number;
  maxLife: number;
  color: string;
}

const BLUE_PALETTE = ['#0755F5', '#2B6EFF', '#003BCB', '#5D98FF'];

export const BlueXCursorTrail: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const canvas = canvasRef.current;
    const cursorEl = cursorRef.current;
    if (!canvas || !cursorEl) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: Particle[] = [];
    let lastSpawnTime = 0;
    let lastX = -100;
    let lastY = -100;
    let isHoveringInteractive = false;

    const cursorX = gsap.quickTo(cursorEl, 'x', { duration: 0.16, ease: 'power3.out' });
    const cursorY = gsap.quickTo(cursorEl, 'y', { duration: 0.16, ease: 'power3.out' });

    const spawnX = (x: number, y: number, count = 1, burst = false) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = burst ? 0.9 + Math.random() * 1.9 : 0.25 + Math.random() * 0.75;
        particles.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (burst ? 0.3 : 0.15),
          size: burst ? 5 + Math.random() * 5 : 4 + Math.random() * 4.5,
          alpha: burst ? 0.9 : 0.68,
          rotation: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.08,
          life: 0,
          maxLife: burst ? 38 + Math.random() * 18 : 28 + Math.random() * 16,
          color: BLUE_PALETTE[Math.floor(Math.random() * BLUE_PALETTE.length)],
        });
      }
      if (particles.length > 90) {
        particles.splice(0, particles.length - 90);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      cursorEl.style.opacity = '1';
      cursorX(x);
      cursorY(y);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, [role="button"], input, select, textarea, article')
      );

      if (interactive !== isHoveringInteractive) {
        isHoveringInteractive = interactive;
        gsap.to(cursorEl, {
          scale: interactive ? 1.45 : 1,
          rotation: interactive ? 90 : 0,
          duration: 0.28,
          ease: 'power3.out',
        });
        if (interactive) {
          spawnX(x, y, 3, true);
        }
      }

      const now = performance.now();
      const dist = Math.hypot(x - lastX, y - lastY);
      if (dist > 14 && now - lastSpawnTime > 28) {
        spawnX(x, y, interactive ? 2 : 1, false);
        lastSpawnTime = now;
        lastX = x;
        lastY = y;
      }
    };

    const onClick = (e: MouseEvent) => {
      spawnX(e.clientX, e.clientY, 6, true);
    };

    const onMouseLeave = () => {
      cursorEl.style.opacity = '0';
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onClick, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    let animId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;
        const progress = p.life / p.maxLife;
        const currentAlpha = p.alpha * (1 - progress);
        const currentSize = p.size * (1 - progress * 0.35);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = currentAlpha;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';

        const half = currentSize / 2;
        ctx.beginPath();
        ctx.moveTo(-half, -half);
        ctx.lineTo(half, half);
        ctx.moveTo(half, -half);
        ctx.lineTo(-half, half);
        ctx.stroke();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onClick);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9998]"
        aria-hidden="true"
      />
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 -ml-2.5 -mt-2.5 w-5 h-5 pointer-events-none z-[9999] opacity-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
          <path
            d="M2.5 2.5L11.5 11.5M11.5 2.5L2.5 11.5"
            stroke="#0755F5"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </>
  );
};
