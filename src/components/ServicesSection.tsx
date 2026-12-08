import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onOpenContact: () => void;
}

const SERVICE_CARD_MEDIA: Record<
  ServiceItem['iconKey'],
  { gradient: string; badge: string; metric: string }
> = {
  ads: {
    gradient: 'radial-gradient(circle at 75% 25%, #0755F5 0%, #002999 48%, #0e0f14 100%)',
    badge: 'PAID ACQUISITION',
    metric: 'Search · Social · Shopping',
  },
  seo: {
    gradient: 'radial-gradient(circle at 30% 70%, #2b6eff 0%, #0755F5 42%, #0c1222 100%)',
    badge: 'TECHNICAL SEO',
    metric: 'Crawl · Intent · Authority',
  },
  social: {
    gradient: 'radial-gradient(circle at 68% 35%, #5d98ff 0%, #0755F5 45%, #11131a 100%)',
    badge: 'SOCIAL SYSTEMS',
    metric: 'Short-Form · Brand · Reach',
  },
  graphic: {
    gradient: 'radial-gradient(circle at 40% 30%, #0755F5 0%, #003BCB 52%, #141418 100%)',
    badge: 'BRAND CREATIVE',
    metric: 'Art Direction · Ad Suites',
  },
  web: {
    gradient: 'radial-gradient(circle at 75% 65%, #397BFF 0%, #0755F5 46%, #0b0d13 100%)',
    badge: 'WEB ARCHITECTURE',
    metric: 'Speed · UX · Conversion',
  },
  cro: {
    gradient: 'radial-gradient(circle at 28% 32%, #0755F5 0%, #0034B8 50%, #101218 100%)',
    badge: 'EXPERIMENTATION',
    metric: 'Funnels · A/B · Lift',
  },
  analytics: {
    gradient: 'radial-gradient(circle at 65% 25%, #2b6eff 0%, #003BCB 48%, #0d0f14 100%)',
    badge: 'ATTRIBUTION',
    metric: 'GA4 · Server-Side · ROI',
  },
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenContact }) => {
  const trackRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [manualIndex, setManualIndex] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!isDesktop || !trackRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: trackRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.05,
      onUpdate: (self) => {
        setManualIndex(null);
        setScrollProgress(self.progress);
      },
    });

    return () => {
      trigger.kill();
    };
  }, [isDesktop]);

  // Smooth stepped-plateau mapping: dwells gracefully on each centered service before gliding to the next
  const computeDwelledIndex = (progress: number, total: number) => {
    const segments = total - 1;
    const raw = Math.max(0, Math.min(1, progress)) * segments;
    const i = Math.floor(raw);
    if (i >= segments) return segments;
    const frac = raw - i;
    // Dwell from 0.00..0.38 on current card, glide smoothly from 0.38..0.82, dwell 0.82..1.00 on next
    const dwellStart = 0.34;
    const dwellEnd = 0.82;
    if (frac <= dwellStart) return i;
    if (frac >= dwellEnd) return i + 1;
    const t = (frac - dwellStart) / (dwellEnd - dwellStart);
    const eased = 0.5 - 0.5 * Math.cos(Math.PI * t);
    return i + eased;
  };

  const floatIndex =
    manualIndex !== null
      ? manualIndex
      : computeDwelledIndex(scrollProgress, SERVICES.length);
  const activeIdx = Math.min(SERVICES.length - 1, Math.max(0, Math.round(floatIndex)));
  const activeService = SERVICES[activeIdx];

  // Smooth blur + upward reveal whenever active service changes
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.service-copy-stagger',
        { y: 18, opacity: 0, filter: 'blur(6px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.55,
          stagger: 0.06,
          ease: 'power3.out',
          overwrite: 'auto',
        }
      );
    }, contentRef);

    return () => ctx.revert();
  }, [activeIdx]);

  const handleCardTilt = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--tilt-x', `${(-y * 7).toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${(x * 7).toFixed(2)}deg`);
  };

  const resetCardTilt = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.setProperty('--tilt-x', '0deg');
    e.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <section
      id="services"
      ref={trackRef}
      className="relative bg-[#FAF7F5] lg:h-[430vh]"
    >
      {/* Sticky Full-Viewport Stage on Desktop */}
      <div className="lg:sticky lg:top-0 lg:h-screen w-full overflow-hidden flex items-center py-20 lg:py-0">
        <div className="max-w-[1400px] w-full h-full mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 items-center relative gap-8 lg:gap-12">
          {/* LEFT SIDE: Enriched Editorial Copy + Discipline Selector + Deliverables + 2 Buttons */}
          <div className="lg:col-span-6 relative z-20 pr-0 lg:pr-10">
            {/* Subtle Architectural Ghost Numeral */}
            <div
              className="hidden lg:block absolute -left-8 -top-12 font-display font-bold text-[180px] leading-none text-[#0755F5]/[0.045] select-none pointer-events-none"
              aria-hidden="true"
            >
              {activeService.number}
            </div>

            <div className="relative z-10">
              <div className="font-mono-tech text-[11.5px] uppercase tracking-[0.16em] text-[#0755F5] mb-4">
                {activeService.number} / 0{SERVICES.length} — Capabilities
              </div>

              {/* Interactive 7-Discipline Quick Switcher */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {SERVICES.map((s, idx) => {
                  const isCurrent = idx === activeIdx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setManualIndex(idx)}
                      className={`px-3 py-1 rounded-full text-[11.5px] font-medium transition-all duration-200 cursor-pointer ${
                        isCurrent
                          ? 'bg-[#0755F5] text-white shadow-sm'
                          : 'bg-white/80 border border-[#1d1d1f]/10 text-[#5e5e63] hover:text-[#0755F5] hover:border-[#0755F5]/40'
                      }`}
                    >
                      {s.number} · {s.title.split('&')[0].trim()}
                    </button>
                  );
                })}
              </div>

              <div ref={contentRef} className="min-h-[260px]">
                <h2 className="service-copy-stagger font-display font-bold text-[34px] sm:text-[44px] lg:text-[48px] leading-[1.05] tracking-[-0.035em] text-[#1d1d1f]">
                  {activeService.title}
                </h2>

                <p className="service-copy-stagger text-[15.5px] sm:text-[17px] leading-[1.6] text-[#5e5e63] mt-4 max-w-[500px]">
                  {activeService.description}
                </p>

                {/* Deliverables 2x2 Grid */}
                <div className="service-copy-stagger mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-[520px]">
                  {activeService.deliverables.map((d) => (
                    <div
                      key={d}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/75 border border-[#1d1d1f]/8 text-[13px] font-medium text-[#1d1d1f]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0755F5] shrink-0" />
                      <span className="truncate">{d}</span>
                    </div>
                  ))}
                </div>

                <p className="service-copy-stagger text-[13px] text-[#1d1d1f]/70 mt-4 max-w-[490px]">
                  <strong className="text-[#0755F5] font-semibold">SEO &amp; Growth Impact:</strong>{' '}
                  {activeService.seoImpact}
                </p>
              </div>

              {/* Two Clean Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#0755F5] text-white text-[14px] font-medium hover:bg-[#003BCB] transition-colors cursor-pointer group shadow-[0_12px_28px_-10px_rgba(7,85,245,0.45)]"
                >
                  <span>Start Project</span>
                  <span className="w-9 h-9 rounded-full bg-white text-[#0755F5] flex items-center justify-center">
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setManualIndex((activeIdx + 1) % SERVICES.length)}
                  className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full border border-[#1d1d1f]/20 bg-white/85 text-[#1d1d1f] text-[14px] font-medium hover:border-[#0755F5] transition-colors cursor-pointer group"
                >
                  <span>Next Service</span>
                  <span className="w-9 h-9 rounded-full bg-[#1d1d1f] text-white flex items-center justify-center group-hover:bg-[#0755F5] transition-colors">
                    <ArrowRight size={15} />
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Pushed Further Right + Half-Circle Arc + Fluted Cobalt Cards */}
          <div className="lg:col-span-6 relative hidden lg:block h-full pointer-events-none">
            {/* Clean Half-Circle Curve pushed further right */}
            <svg
              viewBox="0 0 680 900"
              className="absolute inset-y-0 right-0 w-full h-full pointer-events-none"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 320 -20 Q 620 450 320 920"
                stroke="#0755F5"
                strokeOpacity="0.28"
                strokeWidth="1.75"
              />
            </svg>

            {/* 3 Visible Cards riding along the Half-Circle Curve pushed right */}
            {SERVICES.map((service, idx) => {
              const delta = idx - floatIndex;
              if (Math.abs(delta) > 1.55) return null;

              const t = (delta + 1.15) / 2.3;
              const clampedT = Math.max(-0.15, Math.min(1.15, t));

              // Quadratic Bezier curve matching M 320 -20 Q 620 450 320 920
              const u = 1 - clampedT;
              const arcX = u * u * 320 + 2 * u * clampedT * 620 + clampedT * clampedT * 320;
              const arcY = u * u * -20 + 2 * u * clampedT * 450 + clampedT * clampedT * 920;

              const distance = Math.abs(delta);
              const scale = Math.max(0.74, 1.12 - distance * 0.32);
              const opacity = Math.max(0, 1 - distance * 0.44);
              const blurPx = distance < 0.16 ? 0 : Math.min(6.5, (distance - 0.16) * 5.2);
              const isFocused = distance < 0.35;
              const media = SERVICE_CARD_MEDIA[service.iconKey];

              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setManualIndex(idx)}
                  onMouseMove={handleCardTilt}
                  onMouseLeave={resetCardTilt}
                  style={{
                    left: `${(arcX / 680) * 100}%`,
                    top: `${(arcY / 900) * 100}%`,
                    transform: `translate(-34%, -50%) scale(${scale}) perspective(950px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))`,
                    opacity,
                    filter: blurPx > 0.1 ? `blur(${blurPx.toFixed(1)}px)` : 'none',
                    zIndex: Math.round(30 - distance * 10),
                    background: media.gradient,
                  }}
                  className={`pointer-events-auto absolute w-[360px] xl:w-[410px] h-[240px] xl:h-[270px] rounded-[24px] overflow-hidden text-left transition-shadow duration-300 cursor-pointer group ${
                    isFocused
                      ? 'shadow-[0_32px_70px_-16px_rgba(7,85,245,0.45)] ring-1 ring-white/30'
                      : 'shadow-xl ring-1 ring-white/15'
                  }`}
                >
                  {/* Fluted Glass Vertical Highlight Overlay */}
                  <div
                    className="absolute inset-0 grid grid-cols-4 pointer-events-none opacity-35"
                    aria-hidden="true"
                  >
                    {[0, 1, 2, 3].map((r) => (
                      <div
                        key={r}
                        className="h-full border-l border-white/25"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(255,255,255,0.12) 0%, transparent 55%)',
                        }}
                      />
                    ))}
                  </div>

                  {/* Subtle Oversized Number Watermark */}
                  <span
                    className="absolute -right-3 -bottom-6 font-display font-bold text-[140px] leading-none text-white/[0.08] select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    {service.number}
                  </span>

                  {/* Card Content */}
                  <div className="relative z-10 h-full p-7 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-white">
                        {media.badge}
                      </span>
                      <span className="font-mono-tech text-[11px] text-white/80">
                        {service.number}
                      </span>
                    </div>

                    <div>
                      <div className="font-display font-semibold text-[21px] xl:text-[24px] leading-tight text-white">
                        {service.title}
                      </div>
                      <div className="font-mono-tech text-[11px] text-white/75 mt-1.5">
                        {media.metric}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mobile Card Strip */}
          <div className="lg:hidden mt-8 flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {SERVICES.map((service, idx) => {
              const media = SERVICE_CARD_MEDIA[service.iconKey];
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setManualIndex(idx)}
                  style={{ background: media.gradient }}
                  className={`shrink-0 w-[260px] h-[170px] rounded-2xl relative overflow-hidden text-left flex flex-col justify-between p-5 text-white ${
                    idx === activeIdx ? 'ring-2 ring-[#0755F5]' : 'opacity-85'
                  }`}
                >
                  <span className="relative z-10 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-white/80">
                    {service.number} · {media.badge}
                  </span>
                  <div className="relative z-10 font-display font-semibold text-[17px] leading-snug">
                    {service.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
