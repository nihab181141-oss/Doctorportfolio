import React from 'react';
import type { AchievementItem } from '../data/siteData';

export const CurvedArrowWhite: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="56"
    height="32"
    viewBox="0 0 56 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M52 28C37 28 24 21 15 8"
      stroke="rgba(255,255,255,0.88)"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M12 16L14.5 7L23 10"
      stroke="rgba(255,255,255,0.88)"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CurvedArrowDark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="54"
    height="32"
    viewBox="0 0 54 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M50 28C35 28 23 20 14 7"
      stroke="#1e293b"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M11 15L13.5 6L22 9"
      stroke="#1e293b"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CurvedArrowBlue: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="56"
    height="30"
    viewBox="0 0 56 30"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M4 6C17 22 33 25 49 18"
      stroke="#0583b9"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeDasharray="3 3"
    />
    <path
      d="M42 13L50 18L44 25"
      stroke="#0583b9"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PencilUnderline: React.FC<{
  className?: string;
  tone?: 'light' | 'blue';
}> = ({ className = '', tone = 'light' }) => {
  const stroke = tone === 'light' ? 'rgba(255,255,255,0.68)' : '#0583b9';
  const stroke2 = tone === 'light' ? 'rgba(255,255,255,0.34)' : 'rgba(5,131,185,0.4)';

  return (
    <svg
      width="160"
      height="14"
      viewBox="0 0 160 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2 8.5C38 2.5 92 2.5 158 7.5"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 11.5C52 7 104 6.5 148 10.5"
        stroke={stroke2}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const HeartbeatLine: React.FC<{
  className?: string;
  tone?: 'light' | 'blue';
}> = ({ className = '', tone = 'light' }) => {
  const stroke = tone === 'light' ? 'rgba(255,255,255,0.45)' : 'rgba(5,131,185,0.45)';
  return (
    <svg
      width="220"
      height="32"
      viewBox="0 0 220 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M0 17H66L75 11L82 22L92 3L102 29L111 12L118 17H154L161 13L167 20L172 17H220"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const MedicalPlusCluster: React.FC<{
  className?: string;
  tone?: 'light' | 'blue';
}> = ({ className = '', tone = 'light' }) => {
  const stroke = tone === 'light' ? 'rgba(255,255,255,0.42)' : 'rgba(5,131,185,0.38)';
  return (
    <svg
      width="78"
      height="58"
      viewBox="0 0 78 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Large pencil cross */}
      <path d="M18 8V28M8 18H28" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" />
      {/* Medium tilted cross */}
      <path d="M56 12L66 22M66 12L56 22" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      {/* Small cross */}
      <path d="M40 38V50M34 44H46" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      {/* Tiny sketch ring */}
      <circle cx="64" cy="44" r="5" stroke={stroke} strokeWidth="1.3" strokeDasharray="2 2" />
      <circle cx="14" cy="44" r="2.2" fill={stroke} />
    </svg>
  );
};

export const StethoscopeSketch: React.FC<{
  className?: string;
  tone?: 'light' | 'blue';
}> = ({ className = '', tone = 'light' }) => {
  const stroke = tone === 'light' ? 'rgba(255,255,255,0.3)' : 'rgba(5,131,185,0.28)';
  return (
    <svg
      width="112"
      height="112"
      viewBox="0 0 112 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M28 20H22C20 20 19 22 19 24V38C19 52 29 63 42 63C55 63 65 52 65 38V24C65 22 64 20 62 20H56"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="30" cy="20" r="2.5" stroke={stroke} strokeWidth="1.8" />
      <circle cx="54" cy="20" r="2.5" stroke={stroke} strokeWidth="1.8" />
      <path
        d="M42 63V76C42 88 52 96 64 96C76 96 86 88 86 76V64"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="86" cy="54" r="10" stroke={stroke} strokeWidth="2" />
      <circle cx="86" cy="54" r="4.5" stroke={stroke} strokeWidth="1.5" strokeDasharray="2 2" />
      <path
        d="M16 96C26 90 36 90 48 98"
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeDasharray="3 3"
      />
    </svg>
  );
};

export const ClinicArchDivider: React.FC<{
  className?: string;
  tone?: 'light' | 'blue';
}> = ({ className = '', tone = 'light' }) => {
  const line = tone === 'light' ? 'bg-white/22' : 'bg-[#0583b9]/25';
  const stroke = tone === 'light' ? 'rgba(255,255,255,0.65)' : '#0583b9';

  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex w-full max-w-[1140px] items-center gap-4 px-5 sm:px-8 ${className}`}
    >
      <div className={`h-px flex-1 ${line}`} />
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <circle cx="13" cy="13" r="11" stroke={stroke} strokeWidth="1.2" strokeDasharray="3 2" />
        <path d="M13 8V18M8 13H18" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <div className={`h-px flex-1 ${line}`} />
    </div>
  );
};

export const PencilQuoteMark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="26"
    height="18"
    viewBox="0 0 26 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M3 16C3 10.5 5.5 6 10.5 2.5M14.5 16C14.5 10.5 17 6 22 2.5"
      stroke="rgba(255,255,255,0.6)"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <circle cx="5.5" cy="14" r="2.2" fill="rgba(255,255,255,0.6)" />
    <circle cx="17" cy="14" r="2.2" fill="rgba(255,255,255,0.6)" />
  </svg>
);

export const MedicalCrossEmblem: React.FC<{
  className?: string;
  tone?: 'light' | 'blue';
}> = ({ className = '', tone = 'light' }) => {
  const stroke = tone === 'light' ? 'rgba(255,255,255,0.85)' : '#0583b9';
  const subtle = tone === 'light' ? 'rgba(255,255,255,0.28)' : 'rgba(5,131,185,0.25)';

  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <circle cx="28" cy="28" r="26" stroke={subtle} strokeWidth="1.25" />
      <circle cx="28" cy="28" r="20" stroke={stroke} strokeWidth="1.4" />
      <path
        d="M25 18H31V25H38V31H31V38H25V31H18V25H25V18Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const BioCellOrnament: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="86"
    height="86"
    viewBox="0 0 86 86"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <circle cx="43" cy="43" r="16" fill="rgba(125,211,252,0.18)" stroke="rgba(186,230,253,0.55)" strokeWidth="1.2" />
    <circle cx="43" cy="43" r="8" fill="rgba(125,211,252,0.28)" stroke="rgba(224,242,254,0.65)" strokeWidth="1" />
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => {
      const rad = (angle * Math.PI) / 180;
      const x1 = 43 + Math.cos(rad) * 16;
      const y1 = 43 + Math.sin(rad) * 16;
      const len = angle % 60 === 0 ? 31 : 25;
      const x2 = 43 + Math.cos(rad) * len;
      const y2 = 43 + Math.sin(rad) * len;
      return (
        <g key={angle}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(186,230,253,0.5)" strokeWidth="1.2" />
          <circle cx={x2} cy={y2} r={angle % 60 === 0 ? 3.2 : 2.1} fill="rgba(224,242,254,0.55)" />
        </g>
      );
    })}
  </svg>
);

export const CertificateThumb: React.FC<{ item: AchievementItem }> = ({ item }) => {
  return (
    <div className="relative h-[68px] w-[104px] shrink-0 overflow-hidden bg-white p-1.5 shadow-sm transition-transform duration-200 group-hover:scale-105">
      <div className="relative flex h-full w-full flex-col justify-between border border-slate-200 px-2 py-1.5">
        {item.variant === 'classic' && (
          <>
            <div className="flex items-center justify-between">
              <div className="h-1 w-8 bg-[#0583b9]" />
              <div className="h-2.5 w-2.5 rounded-full border border-[#0583b9]" />
            </div>
            <div className="space-y-1 text-center">
              <div className="mx-auto h-1 w-12 bg-slate-700" />
              <div className="mx-auto h-[3px] w-10 bg-slate-300" />
              <div className="mx-auto h-[3px] w-7 bg-slate-300" />
            </div>
            <div className="flex items-center justify-between">
              <div className="h-[2px] w-5 bg-slate-300" />
              <div className="h-[2px] w-5 bg-[#0583b9]/70" />
            </div>
          </>
        )}
        {item.variant === 'teal' && (
          <div className="flex h-full items-center gap-1.5">
            <div className="h-full w-3 bg-[#036995]" />
            <div className="flex flex-1 flex-col justify-center gap-1">
              <div className="h-1.5 w-10 bg-slate-700" />
              <div className="h-[3px] w-12 bg-slate-300" />
              <div className="h-[3px] w-9 bg-slate-300" />
              <div className="mt-0.5 flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-amber-400" />
                <div className="h-[2px] w-6 bg-slate-300" />
              </div>
            </div>
          </div>
        )}
        {item.variant === 'seal' && (
          <>
            <div className="flex justify-end">
              <div className="h-0 w-0 border-l-[14px] border-t-[14px] border-l-transparent border-t-[#0a87bd]" />
            </div>
            <div className="my-auto space-y-1 text-center">
              <div className="mx-auto h-1 w-11 bg-slate-700" />
              <div className="mx-auto h-[3px] w-14 bg-slate-300" />
            </div>
            <div className="flex items-end justify-between">
              <div className="h-0 w-0 border-b-[10px] border-r-[10px] border-b-[#0a87bd]/70 border-r-transparent" />
              <div className="h-3 w-3 rounded-full border-2 border-[#0583b9]" />
            </div>
          </>
        )}
        {item.variant === 'modern' && (
          <>
            <div className="h-2 w-full bg-[#02587e]" />
            <div className="my-auto space-y-1 px-0.5">
              <div className="h-1 w-11 bg-slate-700" />
              <div className="h-[3px] w-14 bg-slate-300" />
              <div className="h-[3px] w-10 bg-slate-300" />
            </div>
            <div className="flex items-center justify-end gap-1">
              <div className="h-2 w-2 rounded-full bg-[#0583b9]" />
              <div className="h-[2px] w-5 bg-slate-300" />
            </div>
          </>
        )}
      </div>
    </div>
  );
};
