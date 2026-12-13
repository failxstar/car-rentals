import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { useBooking } from '../../context/BookingContext';
import { buildWhatsAppEnquiryUrl } from '../../utils/booking';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Fleet', to: '/fleet' },
  { label: 'Services', to: '/services' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Process', to: '/process' },
  { label: 'FAQs', to: '/faqs' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { query, openEnquiry } = useBooking();

  const whatsappQuick = buildWhatsAppEnquiryUrl({ query });

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#07080A]/85 backdrop-blur-lg border-b border-[#262A33]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-18 sm:h-20 flex items-center justify-between gap-4 py-3">
          {/* Brand lockup */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-[#111317] border border-[#D6B46C]/45 flex items-center justify-center font-display font-semibold text-sm text-[#D6B46C] group-hover:border-[#D6B46C] transition-colors">
              {SITE_CONFIG.brand.shortMark}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-semibold tracking-wide text-base text-[#F4F2ED]">
                  {SITE_CONFIG.brand.name}
                </span>
                {SITE_CONFIG.isDemoMode && (
                  <span className="hidden sm:inline-flex text-[10px] px-2 py-0.5 rounded-full bg-[#D6B46C]/15 text-[#E8D5A3] border border-[#D6B46C]/30 font-medium">
                    Demo
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#9A9FA8] leading-none mt-0.5">
                {SITE_CONFIG.brand.tagline}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation — Dedicated Routes Only */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm transition-colors ${
                    isActive
                      ? 'text-[#D6B46C] font-medium'
                      : 'text-[#9A9FA8] hover:text-[#F4F2ED]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={whatsappQuick}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enquire on WhatsApp"
              className="w-10 h-10 rounded-xl bg-[#111317] hover:bg-emerald-600/20 border border-[#262A33] hover:border-emerald-500/50 text-emerald-400 flex items-center justify-center transition-colors"
              title="WhatsApp Enquiry"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="hidden xl:inline-flex items-center gap-2 px-3.5 h-10 rounded-xl bg-[#111317] border border-[#262A33] hover:border-[#D6B46C]/50 text-xs font-medium text-[#F4F2ED] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D6B46C]" />
              <span>Call Desk</span>
            </a>
            <button
              type="button"
              onClick={() => openEnquiry(null)}
              className="px-4 h-10 rounded-xl bg-[#D6B46C] hover:bg-[#DFC37E] text-[#07080A] font-semibold text-sm transition-colors"
            >
              Enquire Now
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-xl bg-[#111317] border border-[#262A33] text-[#F4F2ED]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#111317] border-t border-[#262A33] px-4 py-5 space-y-4">
          <div className="flex flex-col space-y-1.5">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `py-2.5 px-3 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-[#191C22] text-[#D6B46C] font-medium'
                      : 'text-[#F4F2ED] hover:bg-[#191C22]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-[#262A33]">
            <a
              href={whatsappQuick}
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 rounded-xl bg-emerald-600/90 text-white text-sm font-semibold flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openEnquiry(null);
              }}
              className="h-11 rounded-xl bg-[#D6B46C] text-[#07080A] text-sm font-semibold"
            >
              Enquire Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
