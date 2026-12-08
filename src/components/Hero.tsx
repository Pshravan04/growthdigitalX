import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { BlueGlassComposition } from './hero/BlueGlassComposition';
import { LeftXParticles } from './hero/LeftXParticles';

const CLIENT_LOGOS_HERO = [
  { id: 'c1', name: 'APEX LABS', mark: 'diamond' },
  { id: 'c2', name: 'KINETIX', mark: 'bars' },
  { id: 'c3', name: 'STRATA', mark: 'layers' },
  { id: 'c4', name: 'LUMINA', mark: 'ring' },
  { id: 'c5', name: 'VORTEX', mark: 'cross' },
  { id: 'c6', name: 'MONOLITH', mark: 'square' },
];

const LogoMark: React.FC<{ mark: string }> = ({ mark }) => {
  switch (mark) {
    case 'diamond':
      return (
        <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 1.5L14.5 8L8 14.5L1.5 8L8 1.5Z" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="8" cy="8" r="2" fill="currentColor" />
        </svg>
      );
    case 'bars':
      return (
        <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <rect x="2" y="8" width="2.5" height="6" fill="currentColor" />
          <rect x="6.75" y="4.5" width="2.5" height="9.5" fill="currentColor" />
          <rect x="11.5" y="2" width="2.5" height="12" fill="currentColor" />
        </svg>
      );
    case 'layers':
      return (
        <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M2 5.5L8 2.5L14 5.5L8 8.5L2 5.5Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M2 10.5L8 13.5L14 10.5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'ring':
      return (
        <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="8" cy="8" r="2" fill="currentColor" />
        </svg>
      );
    case 'cross':
      return (
        <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3 3L13 13M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6 8H10" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
};

interface HeroProps {
  onOpenContact: () => void;
  onNavigate?: (id: string) => void;
  onExploreServices?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenContact,
  onNavigate,
  onExploreServices,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const compositionRef = useRef<HTMLDivElement | null>(null);
  const brandingRef = useRef<HTMLDivElement | null>(null);
  const [mumbaiTime, setMumbaiTime] = useState(() =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setMumbaiTime(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date())
      );
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-heading-line', {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
      })
        .from(
          '.hero-desc-group',
          {
            y: 16,
            opacity: 0,
            duration: 0.75,
          },
          '-=0.6'
        )
        .from(
          '.hero-cta-wrap',
          {
            scale: 0.9,
            opacity: 0,
            duration: 0.6,
          },
          '-=0.5'
        )
        .from(
          '.hero-fluted-orb',
          {
            opacity: 0,
            scale: 0.94,
            duration: 1.3,
            stagger: 0.06,
            ease: 'expo.out',
          },
          0.15
        )
        .from(
          '.hero-central-brand, .hero-floating-label',
          {
            opacity: 0,
            y: 8,
            duration: 0.8,
            stagger: 0.07,
          },
          '-=0.75'
        );
    }, heroRef);

    if (prefersReduced) {
      return () => ctx.revert();
    }

    const compX = compositionRef.current
      ? gsap.quickTo(compositionRef.current, 'x', { duration: 0.9, ease: 'power3.out' })
      : null;
    const compY = compositionRef.current
      ? gsap.quickTo(compositionRef.current, 'y', { duration: 0.9, ease: 'power3.out' })
      : null;
    const brandX = brandingRef.current
      ? gsap.quickTo(brandingRef.current, 'x', { duration: 0.75, ease: 'power3.out' })
      : null;
    const brandY = brandingRef.current
      ? gsap.quickTo(brandingRef.current, 'y', { duration: 0.75, ease: 'power3.out' })
      : null;

    const onMouseMove = (e: MouseEvent) => {
      const rect = heroEl.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      compX?.(nx * 16);
      compY?.(ny * 12);
      brandX?.(nx * 6);
      brandY?.(ny * 5);
    };

    heroEl.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      heroEl.removeEventListener('mousemove', onMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between"
      style={{ backgroundColor: '#FAF5F4' }}
    >
      {/* LEFT-SIDE BLUE "X" MICRO PARTICLES */}
      <LeftXParticles />

      {/* RIGHT HALF: Full-Height Fluted Vertical Glass Ribbons + Stepped Giant Cobalt Sphere */}
      <BlueGlassComposition
        compositionRef={compositionRef}
        brandingRef={brandingRef}
      />

      {/* Top spacer for fixed Navbar */}
      <div className="h-24 shrink-0" />

      {/* LEFT CONTENT AREA */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-16 my-auto py-12 lg:py-0">
        <div className="w-full lg:w-[50%] max-w-[590px]">
          {/* Eyebrow Telemetry Line */}
          <div className="hero-heading-line inline-flex flex-wrap items-center gap-2 text-[12px] sm:text-[12.5px] text-[#5e5e63] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#0755F5] shrink-0" />
            <span>Performance Marketing</span>
            <span className="opacity-45">·</span>
            <span>Technical SEO</span>
            <span className="opacity-45">·</span>
            <span>{mumbaiTime} IST</span>
          </div>

          {/* Glossy Cobalt Metallic Display Headline (2 balanced lines) */}
          <h1
            className="text-[34px] sm:text-[44px] lg:text-[44px] xl:text-[52px] font-medium leading-[1.06] tracking-[-0.035em]"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            <span
              className="hero-heading-line block whitespace-nowrap bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(125deg, #002999 0%, #0755F5 32%, #6ca3ff 48%, #003BCB 68%, #0755F5 100%)',
              }}
            >
              Engineered for
            </span>
            <span
              className="hero-heading-line block whitespace-nowrap bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(125deg, #002999 0%, #0755F5 36%, #6ca3ff 54%, #003BCB 76%, #0755F5 100%)',
              }}
            >
              Measurable Growth.
            </span>
          </h1>

          {/* Supporting Copy */}
          <p className="hero-desc-group mt-6 text-[15.5px] sm:text-[17px] leading-[1.58] text-[#1d1d1f]/85 max-w-[490px]">
            Vanity metrics don&apos;t scale businesses. We unite paid acquisition, technical SEO, creative direction, and conversion-first web experiences to turn search and social demand into compounding revenue.
          </p>

          {/* Compact 3-Discipline Telemetry Strip */}
          <div className="hero-desc-group mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] font-mono-tech text-[#5e5e63]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0755F5]" />
              <strong className="text-[#1d1d1f] font-medium">Search</strong> Authority
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0755F5]" />
              <strong className="text-[#1d1d1f] font-medium">Paid</strong> Scale
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0755F5]" />
              <strong className="text-[#1d1d1f] font-medium">Creative &amp; Web</strong> CRO
            </span>
          </div>

          {/* Dual Signature Arrow-Circle Pill CTAs */}
          <div className="hero-cta-wrap mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-5 pl-6 pr-2 py-2 rounded-full bg-[#0755F5] text-white hover:bg-[#003BCB] transition-all duration-300 cursor-pointer group shadow-[0_12px_28px_-8px_rgba(7,85,245,0.45)]"
            >
              <div className="text-left">
                <div className="text-[14.5px] font-semibold leading-tight">
                  Let&apos;s Build Growth
                </div>
                <div className="text-[10.5px] text-white/85 leading-tight mt-0.5">
                  No templates · Strategy built for growth
                </div>
              </div>
              <span className="w-10 h-10 rounded-full bg-white text-[#0755F5] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (onNavigate) onNavigate('services');
                else if (onExploreServices) onExploreServices();
              }}
              className="inline-flex items-center gap-4 pl-6 pr-2 py-2 rounded-full border border-[#1d1d1f]/20 bg-white/80 backdrop-blur-sm text-[#1d1d1f] hover:border-[#0755F5] transition-all duration-300 cursor-pointer group"
            >
              <span className="text-[14px] font-medium">Explore What We Do</span>
              <span className="w-10 h-10 rounded-full bg-[#1d1d1f] text-white flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-[#0755F5]">
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </button>
          </div>

          {/* Mobile Blue Glass Visual */}
          <div className="lg:hidden mt-10 h-[220px] rounded-2xl relative overflow-hidden flex items-center justify-center">
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 60% 50%, #0755F5 0%, #3c7bff 58%, #FAF5F4 100%)',
              }}
            />
            <span className="relative z-10 font-display font-semibold text-[20px] tracking-[0.14em] uppercase text-white">
              GROWTHDIGITALX
            </span>
          </div>
        </div>
      </div>

      {/* Bottom-Left Larger Partner Logo Carousel */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-16 pb-8">
        <div className="w-full lg:w-[46%] pt-4 border-t border-[#1d1d1f]/10 overflow-hidden">
          <div className="flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-[0.14em] text-[#5e5e63] mb-3.5">
            <span>Trusted by ambitious teams</span>
            <span className="opacity-65">[Sample Partner Logos]</span>
          </div>

          <div
            className="gdx-marquee-wrap overflow-hidden"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            }}
          >
            <div className="gdx-marquee-track items-center gap-5 py-1">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-5 shrink-0">
                  {CLIENT_LOGOS_HERO.map((logo) => (
                    <div
                      key={`${dup}-${logo.id}`}
                      className="group flex items-center gap-3 px-5 py-3.5 rounded-2xl border border-[#1d1d1f]/10 bg-white/75 backdrop-blur-sm text-[#1d1d1f]/75 hover:text-[#0755F5] hover:border-[#0755F5]/45 hover:bg-white transition-all duration-300 shadow-[0_4px_16px_-8px_rgba(0,0,0,0.1)] select-none"
                    >
                      <span className="shrink-0 transition-transform duration-300 group-hover:scale-110">
                        <LogoMark mark={logo.mark} />
                      </span>
                      <span className="font-display font-semibold text-[14px] sm:text-[15px] tracking-[0.14em] uppercase whitespace-nowrap">
                        {logo.name}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
