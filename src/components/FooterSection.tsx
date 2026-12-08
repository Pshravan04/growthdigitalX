import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Instagram, Linkedin, Mail, Twitter } from 'lucide-react';

interface FooterSectionProps {
  onNavigate: (id: string) => void;
  onOpenContact: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onNavigate, onOpenContact }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden bg-[#FAF5F4] text-[#1d1d1f]">
      {/* Smooth White -> Electric Cobalt Blue Atmospheric Gradient */}
      <div
        className="absolute inset-x-0 bottom-0 h-[78%] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 95% 75% at 50% 82%, #0755F5 0%, #1d68ff 46%, rgba(120, 175, 255, 0.55) 72%, rgba(250, 245, 244, 0) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[55%] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(7, 85, 245, 0) 0%, rgba(7, 85, 245, 0.72) 45%, #003BCB 100%)',
        }}
        aria-hidden="true"
      />

      {/* Top Centered CTA Block (White fading into Blue) */}
      <div className="relative z-10 max-w-[820px] mx-auto px-6 pt-24 pb-24 sm:pt-28 sm:pb-32 text-center">
        <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-[#1d1d1f]/12 bg-white/80 backdrop-blur-sm text-[12px] font-medium text-[#5e5e63] shadow-xs">
          Let&apos;s Create Together
        </div>

        <h2 className="font-display text-[38px] sm:text-[54px] lg:text-[60px] leading-[1.05] tracking-[-0.035em] text-[#1d1d1f] mt-6">
          <span className="font-bold">Built for</span>{' '}
          <span className="font-normal text-[#0755F5]">brands</span>
          <br />
          <span className="font-bold">that mean</span>{' '}
          <span className="font-normal">business.</span>
        </h2>

        <p className="text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#5e5e63] max-w-[460px] mx-auto mt-5">
          From startups to scaling products, GrowthDigitalX helps ambitious teams build growth systems worth talking about. You could be next.
        </p>

        <div className="mt-7">
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-xl bg-[#0755F5] text-white font-display font-medium text-[14px] shadow-[0_12px_30px_-8px_rgba(7,85,245,0.55)] hover:bg-[#003BCB] hover:-translate-y-0.5 transition-all duration-250 cursor-pointer"
          >
            <span>Get Quote</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>

      {/* Middle 5-Column Footer Links & Newsletter */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 pt-8 pb-14 text-white">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
          {/* Brand Column */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2.5 mb-3">
              {/* Layered Rounded-Square Emblem */}
              <div className="w-8 h-8 rounded-lg bg-white/25 p-1 flex items-center justify-center backdrop-blur-sm">
                <div className="w-full h-full rounded-[5px] bg-white text-[#0755F5] flex items-center justify-center font-display font-bold text-[11px]">
                  GX
                </div>
              </div>
              <span className="font-display font-bold text-[19px] tracking-[-0.02em]">
                GrowthDigitalX
              </span>
            </div>
            <p className="text-[13.5px] text-white/85 leading-snug max-w-[200px]">
              Your Digital Growth Partners.
            </p>

            {/* Circular Glass Social Icons */}
            <div className="flex items-center gap-2.5 mt-5">
              {[
                { icon: <Twitter size={14} />, label: 'X / Twitter' },
                { icon: <Instagram size={14} />, label: 'Instagram' },
                { icon: <Linkedin size={14} />, label: 'LinkedIn' },
                { icon: <Mail size={14} />, label: 'Email' },
              ].map((social) => (
                <button
                  key={social.label}
                  type="button"
                  onClick={onOpenContact}
                  aria-label={social.label}
                  className="w-8 h-8 rounded-full border border-white/25 bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-[#0755F5] transition-colors cursor-pointer"
                >
                  {social.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-medium text-white/75 mb-3.5">Services</h3>
            <ul className="space-y-2 text-[13px] text-white/95">
              {[
                'Performance Ads',
                'Technical SEO',
                'Social Media',
                'Graphic Design',
                'Web Development',
              ].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="hover:text-white/70 transition-colors cursor-pointer text-left"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-medium text-white/75 mb-3.5">Company</h3>
            <ul className="space-y-2 text-[13px] text-white/95">
              {[
                { label: 'Home', id: 'hero' },
                { label: 'Services', id: 'services' },
                { label: 'SEO Engine', id: 'seo' },
                { label: 'Case Studies', id: 'work' },
                { label: 'FAQs', id: 'faq' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-white/70 transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-medium text-white/75 mb-3.5">Legal Links</h3>
            <ul className="space-y-2 text-[13px] text-white/95">
              {['Privacy Policy', 'Cookie Policy', 'Terms & Conditions', 'Copyright'].map(
                (label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={onOpenContact}
                      className="hover:text-white/70 transition-colors cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[12.5px] font-medium text-white/90 mb-3">
              Subscribe to our newsletter
            </h3>
            {subscribed ? (
              <div className="flex items-center gap-2 rounded-xl bg-white/15 border border-white/25 px-4 py-3 text-[13px] text-white">
                <CheckCircle2 size={16} />
                <span>Subscribed to GrowthDigitalX insights.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full rounded-full bg-white/16 border border-white/22 px-4 py-2.5 text-[13px] text-white placeholder:text-white/70 focus:outline-none focus:bg-white/24 transition-colors"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-white text-[#1d1d1f] font-display font-medium text-[13px] py-2.5 hover:bg-[#FAF5F4] hover:shadow-lg transition-all cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Giant Bottom Oversized Brand Wordmark (matching reference) */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 pb-6 pt-2 select-none overflow-hidden">
        <div className="flex items-center justify-center gap-4 sm:gap-7">
          {/* Layered Rounded-Square Emblem */}
          <div className="w-[62px] h-[62px] sm:w-[96px] sm:h-[96px] lg:w-[132px] lg:h-[132px] rounded-[18px] sm:rounded-[26px] bg-white/20 p-2 sm:p-3 flex items-center justify-center shrink-0 backdrop-blur-sm border border-white/25">
            <div className="w-full h-full rounded-[12px] sm:rounded-[18px] bg-white/30 p-1.5 sm:p-2.5 flex items-center justify-center">
              <div className="w-full h-full rounded-[8px] sm:rounded-[12px] bg-white flex items-center justify-center font-display font-bold text-[18px] sm:text-[28px] lg:text-[40px] text-[#0755F5]">
                GX
              </div>
            </div>
          </div>

          <span className="font-display font-bold text-[38px] sm:text-[68px] md:text-[86px] lg:text-[116px] xl:text-[134px] leading-none tracking-[-0.04em] text-white whitespace-nowrap">
            GrowthDigitalX
          </span>
        </div>
      </div>
    </footer>
  );
};
