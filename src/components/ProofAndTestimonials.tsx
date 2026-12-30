import React from 'react';
import {
  ACHIEVEMENTS,
  STATS,
  TESTIMONIALS,
  type AchievementItem,
  type PatientTestimonial,
} from '../data/siteData';
import {
  CertificateThumb,
  ClinicArchDivider,
  HeartbeatLine,
  MedicalPlusCluster,
  PencilQuoteMark,
  PencilUnderline,
} from './Graphics';

interface ProofAndTestimonialsProps {
  onOpenCertificate: (item: AchievementItem) => void;
  onOpenTestimonial: (item: PatientTestimonial) => void;
}

export const ProofAndTestimonials: React.FC<ProofAndTestimonialsProps> = ({
  onOpenCertificate,
  onOpenTestimonial,
}) => {
  return (
    <>
      {/* 4-Column Stats Counter Strip — tighter height + vertical hairline rules + ECG edges */}
      <section className="relative overflow-hidden bg-[#036e9c] py-8 sm:py-9">
        <HeartbeatLine
          tone="light"
          className="pointer-events-none absolute left-2 top-1/2 hidden -translate-y-1/2 opacity-30 xl:block"
        />
        <HeartbeatLine
          tone="light"
          className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 opacity-30 xl:block"
        />
        <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-y-6 text-center md:grid-cols-4 md:divide-x md:divide-white/20 md:gap-y-0">
            {STATS.map((stat) => (
              <div key={stat.label} className="space-y-1 px-4">
                <p className="font-display text-[28px] font-semibold tracking-tight text-white tabular-nums sm:text-[34px]">
                  {stat.value}
                </p>
                <p className="text-[12px] font-medium text-white/82">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* My Appreciation & Achievements — tighter row spacing & pencil line-art accents */}
      <section
        id="achievements"
        className="relative overflow-hidden border-t border-white/12 bg-[#0579ab] py-12 sm:py-14"
      >
        <div
          aria-hidden="true"
          className="clinic-dot-grid-light pointer-events-none absolute -left-2 bottom-8 hidden h-28 w-16 opacity-35 lg:block"
        />
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          {/* Split Header */}
          <div className="grid grid-cols-1 items-end gap-5 md:grid-cols-12">
            <div className="relative md:col-span-6">
              <h2 className="font-display text-[28px] font-medium leading-[1.18] tracking-tight text-white sm:text-[34px]">
                My Appreciation
                <br />
                <span className="relative inline-block">
                  Achievements
                  <PencilUnderline
                    tone="light"
                    className="pointer-events-none absolute -bottom-2 left-0 w-full opacity-80"
                  />
                </span>
              </h2>
            </div>
            <div className="relative md:col-span-6 md:flex md:items-center md:justify-end md:gap-4">
              <MedicalPlusCluster
                tone="light"
                className="pointer-events-none hidden h-11 w-14 shrink-0 opacity-55 lg:block"
              />
              <p className="max-w-[390px] text-[12.5px] leading-[1.65] text-white/85">
                Recognizing decades of clinical dedication, medical fellowship honors,
                and ongoing international research committed to patient well-being and
                preventive family care.
              </p>
            </div>
          </div>

          {/* Achievement Rows */}
          <div className="mt-8 divide-y divide-white/18 border-y border-white/18">
            {ACHIEVEMENTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenCertificate(item)}
                className="group grid w-full cursor-pointer grid-cols-1 items-center gap-4 py-4 text-left transition-colors duration-150 hover:bg-white/[0.06] md:grid-cols-12 md:gap-6 md:px-2"
              >
                <div className="md:col-span-4">
                  <p className="text-[11.5px] font-medium text-white/75 tabular-nums">
                    ({item.year})
                  </p>
                  <h3 className="mt-0.5 font-display text-[16px] font-medium leading-[1.35] text-white">
                    {item.degree}
                  </h3>
                </div>

                <div className="md:col-span-5">
                  <p className="font-display text-[14.5px] font-semibold text-white">
                    {item.institution}
                  </p>
                  <p className="mt-1 max-w-[380px] text-[12.5px] leading-[1.55] text-white/82">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center md:col-span-3 md:justify-end">
                  <CertificateThumb item={item} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#0579ab]">
        <ClinicArchDivider tone="light" />
      </div>

      {/* What My Patients Say — tighter padding + quote marks & flanking plus accents */}
      <section className="relative overflow-hidden bg-[#0583b9] py-12 sm:py-14">
        <div
          aria-hidden="true"
          className="clinic-dot-grid-light pointer-events-none absolute right-3 top-10 hidden h-24 w-20 opacity-35 lg:block"
        />
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <div className="relative text-center">
            <MedicalPlusCluster
              tone="light"
              className="pointer-events-none absolute left-4 top-0 hidden opacity-50 md:block"
            />
            <MedicalPlusCluster
              tone="light"
              className="pointer-events-none absolute right-4 top-0 hidden opacity-50 md:block"
            />
            <h2 className="font-display text-[28px] font-medium leading-[1.2] tracking-tight text-white text-balance sm:text-[34px]">
              What My Patients{' '}
              <span className="relative inline-block">
                Say
                <PencilUnderline
                  tone="light"
                  className="pointer-events-none absolute -bottom-2 left-0 w-full opacity-80"
                />
              </span>
            </h2>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col border border-white/15 bg-white/[0.04] p-2.5 transition-colors hover:bg-white/[0.08]"
              >
                <button
                  type="button"
                  onClick={() => onOpenTestimonial(item)}
                  className="flex h-full cursor-pointer flex-col text-left focus-visible:outline-offset-4"
                >
                  <div className="relative w-full overflow-hidden border-[2px] border-white/95 bg-[#036995] aspect-[4/4.1]">
                    <img
                      src={item.image}
                      alt={`${item.patientName} — ${item.condition} recovery story`}
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: item.imagePosition }}
                      className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-110 ${
                        item.imageScale ?? ''
                      }`}
                    />
                  </div>

                  <div className="flex flex-1 flex-col px-1 pt-3 pb-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-white/75">
                        {item.role} · {item.patientName}
                      </span>
                      <PencilQuoteMark className="h-3.5 w-5 shrink-0 opacity-75" />
                    </div>
                    <h3 className="mt-1 font-display text-[15px] font-semibold text-white transition-colors group-hover:text-cerulean-100">
                      {item.condition}
                    </h3>
                    <p className="mt-1 text-[12px] leading-[1.55] text-white/82">
                      {item.excerpt}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
