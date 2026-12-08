import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (id: string) => void;
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { label: 'Services', id: 'services' },
  { label: 'SEO Engine', id: 'seo' },
  { label: 'Work', id: 'work' },
  { label: 'Process', id: 'process' },
  { label: 'Insights', id: 'insights' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onOpenContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);

      const offsets = NAV_LINKS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      const closest = offsets.reduce((a, b) => (a.top < b.top ? a : b));
      if (window.scrollY < 260) {
        setActiveId('hero');
      } else if (closest.top < 700) {
        setActiveId(closest.id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ease-out ${
          scrolled ? 'top-4 px-4 sm:px-6' : 'top-0 px-6 sm:px-12 lg:px-16 pt-6'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between transition-all duration-500 ease-out ${
            scrolled
              ? 'max-w-[960px] rounded-full bg-[#FAF5F4]/85 backdrop-blur-2xl border border-[#1d1d1f]/10 px-4 sm:px-6 py-2.5 shadow-[0_14px_40px_-14px_rgba(7,85,245,0.2)]'
              : 'max-w-[1440px] py-2'
          }`}
        >
          {/* Left: Geometric Brand Mark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLink('hero');
            }}
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label="GrowthDigitalX Home"
          >
            <span className="w-7 h-7 rounded-lg bg-[#1d1d1f] text-white flex items-center justify-center font-display font-bold text-[12px] tracking-tight group-hover:bg-[#0755F5] transition-colors">
              GX
            </span>
            <span className="font-display font-semibold text-[13px] sm:text-[14px] tracking-[0.12em] uppercase text-[#1d1d1f]">
              GROWTHDIGITALX
            </span>
          </a>

          {/* Center: Clean Pill Navigation */}
          <nav
            className={`hidden md:flex items-center gap-1 rounded-full transition-colors ${
              scrolled
                ? 'bg-transparent'
                : 'bg-white/60 backdrop-blur-md border border-[#1d1d1f]/8 px-2 py-1'
            }`}
            aria-label="Primary"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLink(link.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-all duration-250 cursor-pointer ${
                    isActive
                      ? 'bg-[#1d1d1f] text-white shadow-sm'
                      : 'text-[#1d1d1f]/80 hover:text-[#0755F5] hover:bg-white/80'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Action CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenContact}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1d1d1f] text-white text-[12px] font-medium tracking-[0.02em] hover:bg-[#0755F5] hover:scale-[1.03] transition-all duration-250 cursor-pointer group"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="md:hidden w-9 h-9 rounded-full border border-[#1d1d1f]/12 bg-white/80 backdrop-blur-md flex items-center justify-center text-[#1d1d1f] cursor-pointer"
            >
              {mobileOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Glassmorphic Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-[#FAF5F4]/95 backdrop-blur-2xl pt-24 pb-8 px-6 flex flex-col justify-between md:hidden overflow-y-auto">
          <div className="divide-y divide-[#1d1d1f]/10">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLink(link.id)}
                className="w-full py-4 text-left font-display text-[28px] font-medium text-[#1d1d1f] hover:text-[#0755F5] transition-colors cursor-pointer flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ArrowUpRight size={20} className="opacity-40" />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenContact();
            }}
            className="w-full py-3.5 rounded-full bg-[#1d1d1f] text-white font-display font-medium text-[15px] flex items-center justify-center gap-2 hover:bg-[#0755F5] transition-colors cursor-pointer mt-8"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      )}
    </>
  );
};
