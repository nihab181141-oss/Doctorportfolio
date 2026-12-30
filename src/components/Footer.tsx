import React from 'react';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS, OPENING_HOURS } from '../data/siteData';
import { HeartbeatLine, MedicalPlusCluster } from './Graphics';

interface FooterProps {
  onOpenAppointment: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAppointment }) => {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact-footer"
      className="relative overflow-hidden border-t border-white/15 bg-[#025478] text-white"
    >
      <MedicalPlusCluster
        tone="light"
        className="pointer-events-none absolute right-6 top-6 hidden opacity-35 md:block"
      />
      <div className="mx-auto max-w-[1140px] px-5 py-10 sm:px-8 sm:py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <a
              href="#home"
              className="font-display text-[23px] font-bold tracking-tight text-white"
            >
              {CONTACT_INFO.brand}
            </a>
            <p className="mt-2.5 max-w-[260px] text-[12.5px] leading-[1.62] text-white/80">
              Compassionate family medicine, internal care, preventive diagnostics, and
              specialist consultations dedicated to lifelong well-being.
            </p>
            <div className="mt-4 flex items-center gap-4 text-white/85">
              <a
                href="#home"
                aria-label="Facebook"
                className="transition-colors hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#home"
                aria-label="Twitter"
                className="transition-colors hover:text-white"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#home"
                aria-label="Instagram"
                className="transition-colors hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#home"
                aria-label="LinkedIn"
                className="transition-colors hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-[15px] font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-[12.5px] text-white/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-display text-[15px] font-semibold text-white">
              Contact Info
            </h3>
            <ul className="mt-3 space-y-2.5 text-[12.5px] text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/75" aria-hidden="true" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-white/75" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="transition-colors hover:text-white"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-white/75" aria-hidden="true" />
                <a
                  href={`tel:${CONTACT_INFO.phoneClean}`}
                  className="tabular-nums transition-colors hover:text-white"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Action */}
          <div>
            <h3 className="font-display text-[15px] font-semibold text-white">
              Clinic Hours
            </h3>
            <ul className="mt-3 space-y-1.5 text-[12.5px] text-white/80">
              {OPENING_HOURS.slice(0, 3).map((item) => (
                <li key={item.day} className="flex items-center justify-between gap-3">
                  <span>{item.day}</span>
                  <span className="tabular-nums whitespace-nowrap text-white/92">
                    {item.hours}
                  </span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={onOpenAppointment}
              className="mt-4 w-full cursor-pointer border border-white/65 px-5 py-2 text-[12.5px] font-medium text-white transition-colors duration-150 hover:bg-white hover:text-[#025478] sm:w-auto"
            >
              Book Appointment
            </button>
          </div>
        </div>

        {/* Bottom Copyright, Heartbeat line & Floraxen Labs Credit */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-5 text-center text-[12.5px] text-white/80 sm:flex-row sm:text-left">
          <p>&copy; {year} Sanara Medical Center. All rights reserved.</p>
          <HeartbeatLine tone="light" className="hidden h-5 w-36 opacity-45 md:block" />
          <p className="font-medium text-white">Made by Floraxen Labs.</p>
        </div>
      </div>
    </footer>
  );
};
