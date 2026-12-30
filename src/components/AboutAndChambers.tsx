import React from 'react';
import { Check } from 'lucide-react';
import {
  CHAMBERS,
  DOCTOR_HIGHLIGHTS,
  MEDIA,
  type ChamberItem,
} from '../data/siteData';
import {
  BioCellOrnament,
  ClinicArchDivider,
  HeartbeatLine,
  MedicalCrossEmblem,
  MedicalPlusCluster,
  PencilUnderline,
  StethoscopeSketch,
} from './Graphics';

interface AboutAndChambersProps {
  onOpenBioModal: () => void;
  onSelectChamber: (chamber: ChamberItem) => void;
}

export const AboutAndChambers: React.FC<AboutAndChambersProps> = ({
  onOpenBioModal,
  onSelectChamber,
}) => {
  return (
    <>
      {/* Hello DR. Harper Emily Section — tighter padding + rich hand-drawn illustrations */}
      <section
        id="about"
        className="relative overflow-hidden bg-[#0378aa] py-12 sm:py-16 lg:py-16"
      >
        {/* Subtle stethoscope pencil sketch filling open right space */}
        <StethoscopeSketch
          tone="light"
          className="pointer-events-none absolute -right-2 bottom-6 hidden h-32 w-32 opacity-75 lg:block"
        />
        <div
          aria-hidden="true"
          className="clinic-dot-grid-light pointer-events-none absolute left-4 top-10 hidden h-28 w-20 opacity-40 lg:block"
        />

        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-12">
            {/* Left Portrait Column */}
            <div className="relative flex justify-center lg:col-span-5 lg:justify-start">
              <BioCellOrnament className="pointer-events-none absolute -left-8 bottom-10 hidden opacity-90 lg:block" />

              <div className="relative w-full max-w-[330px] sm:max-w-[360px]">
                {/* Dot grid accent behind bottom-right edge */}
                <div
                  aria-hidden="true"
                  className="clinic-dot-grid-light pointer-events-none absolute -bottom-4 -right-4 h-20 w-20 opacity-50"
                />
                <div className="relative overflow-hidden border-[3px] border-white/85 bg-[#0b83ba] shadow-lg">
                  <img
                    src={MEDIA.heroDoctor}
                    alt="Dr. Harper Emily, Family Medicine Specialist"
                    referrerPolicy="no-referrer"
                    className="block aspect-[4/4.35] w-full object-cover object-top"
                  />
                </div>
                <MedicalCrossEmblem
                  tone="light"
                  className="pointer-events-none absolute -right-5 -top-5 h-12 w-12 sm:-right-6 sm:-top-6 sm:h-14 sm:w-14"
                />
              </div>
            </div>

            {/* Right Bio Copy Column */}
            <div className="relative lg:col-span-7">
              <MedicalPlusCluster
                tone="light"
                className="pointer-events-none absolute right-2 top-0 hidden opacity-65 sm:block"
              />
              <p className="font-display text-[26px] font-light leading-tight text-white sm:text-[30px]">
                Hello
              </p>
              <h2 className="mt-0.5 font-display text-[30px] font-semibold leading-tight tracking-tight text-white sm:text-[38px]">
                <span className="relative inline-block">
                  DR. Harper Emily
                  <PencilUnderline
                    tone="light"
                    className="pointer-events-none absolute -bottom-2 left-0 w-[210px] opacity-85"
                  />
                </span>
              </h2>

              <p className="mt-5 max-w-[580px] text-[13.5px] leading-[1.68] text-white/88 sm:text-[14px]">
                I&apos;m a Medicine &amp; Health Specialist doctor (MBBS, FCPS, MACP). I
                received my medical degree from New York Medical College and bring 25
                years of clinical experience in internal and family medicine. The mission
                of Sanara is to improve the health of our community by upholding the
                highest standards of clinical care, preventive education, and human
                compassion.
              </p>

              {/* 2x2 Checkmark Feature Grid */}
              <ul className="mt-5 grid max-w-[460px] grid-cols-1 gap-x-8 gap-y-2.5 border-y border-white/18 py-4 sm:grid-cols-2">
                {DOCTOR_HIGHLIGHTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-[13.5px] font-medium text-white"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-white/95"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onOpenBioModal}
                  className="cursor-pointer border border-white/75 px-7 py-2.5 text-[12.5px] font-medium text-white transition-colors duration-150 hover:bg-white hover:text-[#0378aa] whitespace-nowrap"
                >
                  About More Now
                </button>
                <HeartbeatLine
                  tone="light"
                  className="hidden h-7 w-44 opacity-65 sm:block"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Crafted hairline divider with central medical cross */}
      <div className="bg-[#0378aa]">
        <ClinicArchDivider tone="light" />
      </div>

      {/* Contact My Medical Chamber Table — tightened rows + quick assurance strip */}
      <section
        id="chambers"
        className="relative overflow-hidden bg-[#046e9c] py-12 sm:py-14"
      >
        <div
          aria-hidden="true"
          className="clinic-dot-grid-light pointer-events-none absolute right-6 top-8 hidden h-20 w-28 opacity-35 md:block"
        />
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="relative text-center">
            <MedicalPlusCluster
              tone="light"
              className="pointer-events-none absolute left-4 top-1 hidden opacity-55 md:block"
            />
            <MedicalPlusCluster
              tone="light"
              className="pointer-events-none absolute right-4 top-1 hidden opacity-55 md:block"
            />
            <h2 className="font-display text-[28px] font-medium leading-[1.2] tracking-tight text-white text-balance sm:text-[34px]">
              Contact My Medical{' '}
              <span className="relative inline-block">
                Chamber
                <PencilUnderline
                  tone="light"
                  className="pointer-events-none absolute -bottom-2 left-0 w-full opacity-80"
                />
              </span>
            </h2>
          </div>

          <div className="mt-8 overflow-x-auto border border-white/15 bg-white/[0.03]">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/25 bg-white/[0.06] text-[13.5px] font-semibold text-white">
                  <th className="px-5 py-3.5 font-semibold">Location</th>
                  <th className="px-4 py-3.5 font-semibold">Hospital</th>
                  <th className="px-4 py-3.5 font-semibold">Contact No</th>
                  <th className="px-5 py-3.5 text-right font-semibold sm:text-left">
                    Office No
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/15 text-[13.5px] text-white/88">
                {CHAMBERS.map((chamber) => (
                  <tr
                    key={chamber.id}
                    onClick={() => onSelectChamber(chamber)}
                    className="cursor-pointer transition-colors duration-150 hover:bg-white/[0.09]"
                    title={`Book consultation at ${chamber.hospital}`}
                  >
                    <td className="px-5 py-3.5 font-medium text-white">
                      {chamber.location}
                    </td>
                    <td className="px-4 py-3.5">{chamber.hospital}</td>
                    <td className="px-4 py-3.5 tabular-nums whitespace-nowrap">
                      {chamber.contactNo}
                    </td>
                    <td className="px-5 py-3.5 text-right tabular-nums sm:text-left">
                      {chamber.officeNo}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Grounding assurance row below table */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[12px] text-white/80">
            <span>Select any chamber row above to book directly at that location.</span>
            <div className="flex flex-wrap items-center gap-4">
              <span>4 Global Chambers</span>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <span>Direct Lab Coordination</span>
            </div>
          </div>
        </div>
      </section>

      {/* Wide Clinic Consultation Photo Banner */}
      <section className="relative bg-white py-2 sm:py-3">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden">
          <div className="relative">
            <img
              src={MEDIA.clinicConsultation}
              alt="Doctor with clipboard and nurse examining a senior patient inside a bright cerulean clinic room"
              referrerPolicy="no-referrer"
              className="block h-[240px] w-full object-cover object-center sm:h-[360px] lg:h-[440px]"
            />
            <div
              aria-hidden="true"
              className="clinic-dot-grid pointer-events-none absolute right-[22%] top-6 hidden h-16 w-36 opacity-55 lg:block"
            />
          </div>
        </div>
      </section>
    </>
  );
};
