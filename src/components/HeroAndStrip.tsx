import React from 'react';
import { Facebook, Instagram, Linkedin, Twitter, Stethoscope } from 'lucide-react';
import { CONTACT_INFO, MEDIA, OPENING_HOURS } from '../data/siteData';
import {
  CurvedArrowDark,
  CurvedArrowWhite,
  HeartbeatLine,
  MedicalPlusCluster,
  PencilUnderline,
} from './Graphics';

interface HeroAndStripProps {
  onOpenAppointment: () => void;
}

export const HeroAndStrip: React.FC<HeroAndStripProps> = ({ onOpenAppointment }) => {
  return (
    <section id="home" className="relative w-full overflow-hidden bg-[#0a7bb3]">
      {/* Hero Canvas — compact, balanced height matching screenshot proportions */}
      <div
        className="relative w-full pt-16 sm:pt-20 lg:pt-[74px]"
        style={{
          background:
            'radial-gradient(circle at 68% 42%, #1d90c8 0%, #0d7cb3 45%, #066da0 100%)',
        }}
      >
        {/* Subtle decorative dot matrix and medical plus marks in open areas */}
        <div
          aria-hidden="true"
          className="clinic-dot-grid-light pointer-events-none absolute left-4 top-24 hidden h-28 w-20 opacity-45 xl:block"
        />
        <MedicalPlusCluster
          tone="light"
          className="pointer-events-none absolute left-[46%] top-20 hidden opacity-70 lg:block"
        />
        <div
          aria-hidden="true"
          className="clinic-dot-grid-light pointer-events-none absolute right-6 bottom-12 hidden h-24 w-24 opacity-35 xl:block"
        />

        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-end gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-4">
          {/* Left Copy Column — tightened bottom spacing + hand-drawn underline & heartbeat line */}
          <div className="relative z-10 pb-4 pt-6 sm:pt-8 lg:col-span-6 lg:pb-12 lg:pt-8">
            <p className="mb-3 text-[12px] font-medium tracking-wide text-white/80">
              MBBS · FCPS · MACP — 25+ Years of Trusted Care
            </p>

            <h1 className="font-display text-[36px] font-bold leading-[1.08] tracking-[0.01em] text-white text-balance sm:text-[48px] lg:text-[54px]">
              A FAMILY OF
              <br />
              MEDICINE AND
              <br />
              <span className="relative inline-block">
                CARE.
                <PencilUnderline
                  tone="light"
                  className="pointer-events-none absolute -bottom-2 left-0 w-full opacity-90"
                />
              </span>
            </h1>

            <p className="mt-6 max-w-[410px] text-[14px] leading-[1.64] text-white/88 sm:text-[14.5px]">
              Compassionate family medicine and internal care dedicated to accurate
              diagnostics, preventive wellness, and attentive treatment for every
              generation.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-6">
              <div className="inline-flex flex-col items-start">
                <a
                  href="#about"
                  className="inline-flex items-center justify-center border border-white/75 px-7 py-2.5 text-[12.5px] font-medium text-white transition-colors duration-150 hover:bg-white hover:text-[#0583b9] whitespace-nowrap"
                >
                  More Information
                </a>
                <CurvedArrowWhite className="ml-20 mt-2 h-6 w-12 opacity-90 sm:ml-24" />
              </div>

              <HeartbeatLine
                tone="light"
                className="hidden h-7 w-40 opacity-75 sm:block"
              />
            </div>

            {/* Compact quick highlights eliminating empty space under hero CTA */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-white/20 pt-4 text-[12px] font-medium text-white/88">
              <span>New York · Lisbon Hospital</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span>24/7 Telemedicine Support</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="tabular-nums">170+ Honors</span>
            </div>
          </div>

          {/* Right Doctor Portrait Column — tighter framing flush against bottom strip */}
          <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
            <div className="relative flex w-full max-w-[400px] items-end justify-center sm:max-w-[440px] lg:max-w-[470px]">
              <img
                src={MEDIA.heroDoctor}
                alt="Dr. Harper Emily smiling in a white medical coat with a royal blue stethoscope"
                referrerPolicy="no-referrer"
                className="hero-portrait-blend block h-[360px] w-full object-cover object-top sm:h-[430px] lg:h-[485px]"
              />
              <div className="sr-only">
                <Stethoscope aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Flush Info Strip — tighter padding & delicate corner line-art accents */}
      <div className="relative z-20 mx-auto max-w-[1200px] px-0 sm:px-8">
        <div className="grid grid-cols-1 items-stretch border-t border-white/15 md:grid-cols-3">
          {/* Column 1: Contact Info */}
          <div className="relative overflow-hidden bg-[#0583b9] px-6 py-7 text-white sm:px-8 sm:py-8">
            <MedicalPlusCluster
              tone="light"
              className="pointer-events-none absolute -bottom-2 right-2 h-12 w-16 opacity-30"
            />
            <h2 className="font-display text-[19px] font-semibold tracking-tight text-white">
              Contact Info
            </h2>
            <dl className="mt-4 space-y-2.5 text-[12.5px] leading-[1.55] text-white/88">
              <div>
                <dt className="inline font-semibold text-white">Address: </dt>
                <dd className="inline">{CONTACT_INFO.address}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-white">Email: </dt>
                <dd className="inline">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="transition-colors hover:text-white hover:underline"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-white">Phone: </dt>
                <dd className="inline tabular-nums">
                  <a
                    href={`tel:${CONTACT_INFO.phoneClean}`}
                    className="transition-colors hover:text-white hover:underline"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-5 flex items-center gap-4 text-white/90">
              <a
                href="#contact-footer"
                aria-label="Sanara on Facebook"
                className="transition-colors hover:text-white"
              >
                <Facebook className="h-3.5 w-3.5" />
              </a>
              <a
                href="#contact-footer"
                aria-label="Sanara on Twitter"
                className="transition-colors hover:text-white"
              >
                <Twitter className="h-3.5 w-3.5" />
              </a>
              <a
                href="#contact-footer"
                aria-label="Sanara on Instagram"
                className="transition-colors hover:text-white"
              >
                <Instagram className="h-3.5 w-3.5" />
              </a>
              <a
                href="#contact-footer"
                aria-label="Sanara on LinkedIn"
                className="transition-colors hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Crisp White Doctors Timetable Card */}
          <div className="relative overflow-hidden bg-white px-6 py-7 text-[#0f2537] sm:px-8 sm:py-8">
            <MedicalPlusCluster
              tone="blue"
              className="pointer-events-none absolute right-2 top-3 h-10 w-14 opacity-35"
            />
            <h2 className="font-display text-[19px] font-semibold tracking-tight text-[#0f2537]">
              Doctors Timetable
            </h2>
            <p className="mt-3 text-[12.5px] leading-[1.6] text-[#526878]">
              Sanara medical center community care is pleased to offer comprehensive
              family consultations and specialist outpatient services throughout the
              week.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenAppointment}
                className="cursor-pointer bg-[#0583b9] px-5 py-2.5 text-[12.5px] font-medium text-white transition-colors duration-150 hover:bg-[#036995] whitespace-nowrap"
              >
                Book Appointment
              </button>
              <CurvedArrowDark className="h-6 w-12 opacity-80" />
            </div>
          </div>

          {/* Column 3: Opening Hours */}
          <div className="relative overflow-hidden bg-[#068bc4] px-6 py-7 text-white sm:px-8 sm:py-8">
            <h2 className="font-display text-[19px] font-semibold tracking-tight text-white">
              Opening Hours
            </h2>
            <ul className="mt-3.5 divide-y divide-white/22 text-[12.5px]">
              {OPENING_HOURS.map((item) => (
                <li
                  key={item.day}
                  className="flex items-center justify-between gap-4 py-2 first:pt-0 last:pb-0"
                >
                  <span className="text-white/90">{item.day}</span>
                  <span className="font-medium text-white tabular-nums whitespace-nowrap">
                    {item.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
