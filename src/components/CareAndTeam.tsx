import React, { useState } from 'react';
import { ArrowRight, PhoneCall, Play } from 'lucide-react';
import {
  CONTACT_INFO,
  HEALTHCARE_EXPERIENCES,
  MEDIA,
  SPECIALISTS,
  type SpecialistDoctor,
} from '../data/siteData';
import {
  CurvedArrowBlue,
  HeartbeatLine,
  MedicalCrossEmblem,
  MedicalPlusCluster,
  PencilUnderline,
  StethoscopeSketch,
} from './Graphics';

interface CareAndTeamProps {
  onOpenVirtualTour: () => void;
  onBookWithDoctor: (doctor: SpecialistDoctor) => void;
}

export const CareAndTeam: React.FC<CareAndTeamProps> = ({
  onOpenVirtualTour,
  onBookWithDoctor,
}) => {
  const [experienceIdx, setExperienceIdx] = useState(0);
  const [activeDoctorIdx, setActiveDoctorIdx] = useState(0);

  const currentExperience = HEALTHCARE_EXPERIENCES[experienceIdx];
  const currentDoctor = SPECIALISTS[activeDoctorIdx];

  const handleNextExperience = () => {
    setExperienceIdx((prev) => (prev + 1) % HEALTHCARE_EXPERIENCES.length);
  };

  return (
    <>
      {/* White Split Telemedicine Banner — tighter spacing + blue pencil sketch accents */}
      <section className="relative overflow-hidden bg-white py-12 text-[#0f2537] sm:py-14">
        <StethoscopeSketch
          tone="blue"
          className="pointer-events-none absolute -right-4 bottom-2 hidden h-32 w-32 opacity-70 lg:block"
        />
        <div
          aria-hidden="true"
          className="clinic-dot-grid pointer-events-none absolute left-4 bottom-6 hidden h-20 w-24 opacity-40 lg:block"
        />

        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Photo Frame */}
            <div className="relative lg:col-span-6">
              <div
                aria-hidden="true"
                className="clinic-dot-grid pointer-events-none absolute -bottom-3 -left-3 h-16 w-20 opacity-50"
              />
              <div className="relative overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src={MEDIA.telemedicine}
                  alt="Smiling doctor wearing a headset during an online telemedicine laptop consultation"
                  referrerPolicy="no-referrer"
                  className="block aspect-[4/2.9] w-full object-cover object-center"
                />
              </div>
              <MedicalCrossEmblem
                tone="blue"
                className="pointer-events-none absolute -right-5 -top-5 hidden h-12 w-12 opacity-85 lg:block"
              />
            </div>

            {/* Right Text & Hotline Call Box */}
            <div className="relative lg:col-span-6 lg:pl-2">
              <MedicalPlusCluster
                tone="blue"
                className="pointer-events-none absolute right-2 top-0 hidden opacity-55 sm:block"
              />
              <h2 className="font-display text-[28px] font-semibold leading-[1.18] tracking-tight text-[#0f2537] text-balance sm:text-[36px]">
                Take The Doctor&apos;s
                <br />
                Build A{' '}
                <span className="relative inline-block">
                  Healthy Life
                  <PencilUnderline
                    tone="blue"
                    className="pointer-events-none absolute -bottom-1.5 left-0 w-full opacity-80"
                  />
                </span>
              </h2>
              <p className="mt-4 max-w-[400px] text-[13.5px] leading-[1.65] text-[#526878]">
                Talk to a doctor online anytime. Our qualified network of physicians is
                available 24/7 for live video consultations, care plans, and direct
                prescriptions via email.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={`tel:${CONTACT_INFO.phoneClean}`}
                  className="inline-flex items-center gap-3.5 bg-[#0583b9] px-6 py-3 text-white transition-colors duration-150 hover:bg-[#036995]"
                >
                  <PhoneCall className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <div className="text-left leading-tight">
                    <span className="block text-[11px] font-medium text-white/85">
                      Hot Line 24/7
                    </span>
                    <span className="mt-0.5 block font-display text-[15px] font-semibold tabular-nums whitespace-nowrap">
                      Call: {CONTACT_INFO.hotlineDisplay}
                    </span>
                  </div>
                </a>
                <CurvedArrowBlue className="hidden h-7 w-14 opacity-80 sm:block" />
              </div>

              <HeartbeatLine
                tone="blue"
                className="mt-4 h-6 w-48 opacity-65"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Virtual Tour Full-Bleed Architectural Corridor Banner */}
      <section className="relative overflow-hidden bg-slate-900">
        <div className="relative h-[320px] w-full sm:h-[390px] lg:h-[430px]">
          <img
            src={MEDIA.virtualTour}
            alt="Modern sunlit Sanara hospital corridor and quiet patient waiting lounge"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/45 to-slate-900/45"
          />

          {/* Subtle corner architectural viewfinder lines */}
          <div className="absolute inset-4 flex flex-col items-center justify-center border border-white/25 px-5 text-center sm:inset-7 sm:px-8">
            <h2 className="font-display text-[28px] font-medium leading-[1.2] tracking-tight text-white text-balance sm:text-[38px]">
              Take A Virtual Tour Of My
              <br />
              Visit My Clinic
            </h2>
            <p className="mt-3 max-w-[500px] text-[13px] leading-[1.64] text-white/88 sm:text-[14px]">
              Explore our serene outpatient suites, modern diagnostic wing, and daylight
              rehabilitation studio designed around patient comfort and safety.
            </p>
            <button
              type="button"
              onClick={onOpenVirtualTour}
              aria-label="Open virtual clinic tour gallery"
              className="mt-6 inline-flex cursor-pointer items-center gap-3 border border-white/80 bg-white/12 px-6 py-2.5 text-[13px] font-medium text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white hover:text-[#0f2537]"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Start Virtual Tour</span>
            </button>
          </div>
        </div>
      </section>

      {/* My Best Healthcare Experience — tighter spacing */}
      <section
        id="services"
        className="relative overflow-hidden bg-[#057bab] py-12 sm:py-14"
      >
        <div
          aria-hidden="true"
          className="clinic-dot-grid-light pointer-events-none absolute left-4 top-8 hidden h-20 w-24 opacity-35 lg:block"
        />
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <div className="relative text-center">
            <MedicalPlusCluster
              tone="light"
              className="pointer-events-none absolute right-6 top-0 hidden opacity-55 md:block"
            />
            <h2 className="font-display text-[28px] font-medium leading-[1.2] tracking-tight text-white text-balance sm:text-[34px]">
              My Best Healthcare{' '}
              <span className="relative inline-block">
                Experience
                <PencilUnderline
                  tone="light"
                  className="pointer-events-none absolute -bottom-2 left-0 w-full opacity-80"
                />
              </span>
            </h2>
          </div>

          <div className="mt-9 grid grid-cols-1 items-stretch overflow-hidden border border-white/20 lg:grid-cols-12">
            <div className="relative bg-[#036995] lg:col-span-7">
              <img
                src={currentExperience.image}
                alt={currentExperience.title}
                referrerPolicy="no-referrer"
                style={{ objectPosition: currentExperience.imagePosition }}
                className="block h-[260px] w-full object-cover sm:h-[320px] lg:h-full lg:min-h-[325px]"
              />
            </div>

            <div className="relative flex flex-col justify-between bg-[#0888be] p-7 text-white sm:p-9 lg:col-span-5">
              <MedicalPlusCluster
                tone="light"
                className="pointer-events-none absolute right-3 top-3 h-10 w-12 opacity-35"
              />
              <div>
                <p className="text-[12px] font-medium text-white/82">
                  {currentExperience.kicker}
                </p>
                <h3 className="mt-1.5 font-display text-[26px] font-semibold leading-[1.2] text-white sm:text-[30px]">
                  {currentExperience.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.65] text-white/88">
                  {currentExperience.description}
                </p>
                <ul className="mt-4 space-y-1.5 text-[12.5px] text-white/92">
                  {currentExperience.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <span aria-hidden="true" className="text-white/60">
                        —
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/18 pt-4">
                <button
                  type="button"
                  onClick={handleNextExperience}
                  aria-label="Show next healthcare experience"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/65 text-white transition-all duration-150 hover:bg-white hover:text-[#0583b9]"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
                <div className="flex items-center gap-3 text-[12px] text-white/85 tabular-nums">
                  <span>Next Specialty</span>
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                  <span>
                    0{experienceIdx + 1} / 0{HEALTHCARE_EXPERIENCES.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* My Best Specialists Professional Team Doctor — tighter spacing & framed portrait backdrop */}
      <section
        id="doctors"
        className="relative overflow-hidden border-t border-white/12 bg-[#036c99] py-12 sm:py-14"
      >
        <div
          aria-hidden="true"
          className="clinic-dot-grid-light pointer-events-none absolute right-5 bottom-8 hidden h-24 w-24 opacity-35 lg:block"
        />
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-end gap-5 md:grid-cols-12">
            <div className="md:col-span-6">
              <h2 className="font-display text-[28px] font-medium leading-[1.18] tracking-tight text-white sm:text-[34px]">
                My Best Specialists
                <br />
                Professional Team{' '}
                <span className="relative inline-block">
                  Doctor
                  <PencilUnderline
                    tone="light"
                    className="pointer-events-none absolute -bottom-2 left-0 w-full opacity-80"
                  />
                </span>
              </h2>
            </div>
            <div className="md:col-span-6 md:flex md:items-center md:justify-end md:gap-4">
              <MedicalPlusCluster
                tone="light"
                className="pointer-events-none hidden h-11 w-14 shrink-0 opacity-50 lg:block"
              />
              <p className="max-w-[380px] text-[12.5px] leading-[1.65] text-white/82">
                A collaborative board-certified team dedicated to thorough diagnostics,
                complex chronic care, and personalized recovery pathways across every
                specialty.
              </p>
            </div>
          </div>

          {/* Mobile/Tablet Active Doctor Card */}
          <div className="mt-7 flex items-center gap-4 border border-white/20 bg-white/[0.08] p-3.5 lg:hidden">
            <img
              src={currentDoctor.image}
              alt={currentDoctor.name}
              referrerPolicy="no-referrer"
              style={{ objectPosition: currentDoctor.imagePosition }}
              className="h-20 w-20 shrink-0 border-2 border-white/85 bg-white object-cover"
            />
            <div className="min-w-0">
              <p className="font-display text-[15.5px] font-semibold text-white truncate">
                {currentDoctor.name}
              </p>
              <p className="text-[12px] text-white/80 truncate">
                {currentDoctor.origin} · {currentDoctor.experience}
              </p>
              <p className="mt-1 text-[11.5px] leading-snug text-white/75 line-clamp-2">
                {currentDoctor.bio}
              </p>
            </div>
          </div>

          {/* Interactive Team Directory */}
          <div className="relative mt-8 lg:mt-10">
            <div className="divide-y divide-white/15 border-y border-white/15">
              {SPECIALISTS.map((doctor, index) => {
                const isActive = index === activeDoctorIdx;
                return (
                  <button
                    key={doctor.id}
                    type="button"
                    onMouseEnter={() => setActiveDoctorIdx(index)}
                    onFocus={() => setActiveDoctorIdx(index)}
                    onClick={() => onBookWithDoctor(doctor)}
                    className={`group relative grid w-full cursor-pointer grid-cols-1 items-center gap-2.5 px-3 py-3.5 text-left transition-colors duration-150 sm:grid-cols-12 sm:gap-4 ${
                      isActive ? 'bg-white/[0.09]' : 'hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="sm:col-span-5 lg:col-span-4">
                      <p className="font-display text-[16px] font-semibold text-white">
                        {doctor.name}
                      </p>
                      <p className="mt-0.5 text-[12px] text-white/78">
                        {doctor.specialty}
                      </p>
                    </div>

                    <div className="hidden lg:col-span-3 lg:block" />

                    <div className="flex items-center justify-between gap-4 sm:col-span-7 lg:col-span-5">
                      <div>
                        <p className="font-display text-[14px] font-medium text-white tabular-nums">
                          {doctor.origin} · {doctor.experience}
                        </p>
                        <p className="mt-0.5 text-[12px] text-white/78">
                          {doctor.hospital}
                        </p>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                          isActive
                            ? 'translate-x-1 text-white'
                            : 'text-white/65 group-hover:translate-x-1 group-hover:text-white'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Desktop Center Featured Portrait with dot-grid accent backing */}
            <div className="pointer-events-none hidden lg:flex lg:items-center lg:justify-center">
              <div
                aria-hidden="true"
                className="clinic-dot-grid-light absolute left-[41%] top-1/2 h-[228px] w-[205px] -translate-x-[44%] -translate-y-[44%] opacity-45"
              />
              <div className="absolute left-[41%] top-1/2 z-10 w-[184px] -translate-x-1/2 -translate-y-1/2 border-[4px] border-white bg-white shadow-xl">
                <img
                  src={currentDoctor.image}
                  alt={currentDoctor.name}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: currentDoctor.imagePosition }}
                  className="block aspect-[4/4.4] w-full object-cover transition-opacity duration-200"
                />
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-[12px] text-white/72">
            Hover to preview specialist portrait · Click any doctor row to schedule a
            consultation.
          </p>
        </div>
      </section>
    </>
  );
};
