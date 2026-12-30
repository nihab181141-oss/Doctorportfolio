import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS } from '../data/siteData';

interface NavbarProps {
  onOpenAppointment: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAppointment }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#036995]/95 shadow-sm backdrop-blur-md border-b border-white/15'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1220px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[74px]">
        {/* Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-[22px] font-bold tracking-tight text-white whitespace-nowrap shrink-0 sm:text-[24px]"
        >
          {CONTACT_INFO.brand}
        </a>

        {/* Primary Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-white/85 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Action Zone */}
        <div className="hidden items-center gap-5 shrink-0 md:flex">
          <a
            href={`tel:${CONTACT_INFO.phoneClean}`}
            className="flex items-center gap-2 text-[12.5px] font-medium text-white/90 transition-colors hover:text-white whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            <span>Call:{CONTACT_INFO.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={onOpenAppointment}
            className="cursor-pointer border border-white/65 px-5 py-2 text-[12.5px] font-medium text-white transition-colors duration-150 hover:bg-white hover:text-[#0583b9] whitespace-nowrap shrink-0"
          >
            Appointment
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 cursor-pointer items-center justify-center border border-white/40 text-white transition-colors hover:bg-white/10 lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {menuOpen && (
        <div className="border-t border-white/15 bg-[#036995] px-5 pb-6 pt-4 shadow-lg lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/12 py-3 text-[15px] font-medium text-white/90 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={`tel:${CONTACT_INFO.phoneClean}`}
              className="flex items-center gap-2 text-[14px] font-medium text-white/90 tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call: {CONTACT_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenAppointment();
              }}
              className="w-full cursor-pointer border border-white/75 bg-white px-5 py-2.5 text-[13px] font-semibold text-[#0583b9] transition-colors hover:bg-cerulean-50 sm:w-auto"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
