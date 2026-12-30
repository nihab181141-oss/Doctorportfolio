import React, { useEffect, useState } from 'react';
import {
  Award,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  X,
} from 'lucide-react';
import {
  CHAMBERS,
  MEDIA,
  SPECIALISTS,
  VIRTUAL_TOUR_SLIDES,
  type AchievementItem,
  type PatientTestimonial,
} from '../data/siteData';

const ModalShell: React.FC<{
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidth?: string;
}> = ({ onClose, title, children, maxWidth = 'max-w-lg' }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className={`relative max-h-[90vh] w-full overflow-y-auto bg-white text-[#0f2537] shadow-2xl ${maxWidth}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center bg-white/90 text-[#0f2537] transition-colors hover:bg-slate-100"
        >
          <X className="h-5 w-5" />
        </button>
        {children}
      </div>
    </div>
  );
};

interface AppointmentModalProps {
  initialChamberId?: string;
  initialDoctorName?: string;
  onClose: () => void;
}

interface StoredBooking {
  id: string;
  name: string;
  email: string;
  phone: string;
  chamber: string;
  doctor: string;
  date: string;
  timeSlot: string;
  notes: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  initialChamberId,
  initialDoctorName,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [chamber, setChamber] = useState(initialChamberId ?? CHAMBERS[0].id);
  const [doctor, setDoctor] = useState(initialDoctorName ?? 'Dr. Harper Emily');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('09:30 AM');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<StoredBooking | null>(null);

  const selectedChamberObj = CHAMBERS.find((c) => c.id === chamber) ?? CHAMBERS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (!date) {
      setError('Please choose a preferred appointment date.');
      return;
    }

    setError('');
    const record: StoredBooking = {
      id: `SAN-${Date.now().toString().slice(-6)}`,
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      chamber: `${selectedChamberObj.hospital}, ${selectedChamberObj.location}`,
      doctor,
      date,
      timeSlot,
      notes: notes.trim(),
    };

    try {
      const raw = window.localStorage.getItem('sanara_appointments');
      const existing: StoredBooking[] = raw ? JSON.parse(raw) : [];
      window.localStorage.setItem(
        'sanara_appointments',
        JSON.stringify([record, ...existing].slice(0, 10))
      );
    } catch {
      // Ignore storage restrictions cleanly without logging
    }

    setConfirmed(record);
  };

  return (
    <ModalShell onClose={onClose} title="Book Appointment" maxWidth="max-w-xl">
      <div className="bg-[#0583b9] px-6 py-6 text-white sm:px-8">
        <p className="text-[12px] font-medium text-white/80">Sanara Medical Care</p>
        <h2 className="mt-1 font-display text-[24px] font-semibold">
          Book an Appointment
        </h2>
      </div>

      {confirmed ? (
        <div className="px-6 py-8 sm:px-8">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0583b9]" />
            <div>
              <h3 className="font-display text-[19px] font-semibold text-[#0f2537]">
                Request Confirmed
              </h3>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#526878]">
                Thank you, {confirmed.name}. Our clinic desk has recorded your request
                under reference{' '}
                <span className="font-semibold text-[#0f2537] tabular-nums">
                  {confirmed.id}
                </span>
                .
              </p>
            </div>
          </div>

          <dl className="mt-6 space-y-2.5 border-y border-slate-200 py-4 text-[13px]">
            <div className="flex justify-between gap-4">
              <dt className="text-[#526878]">Physician</dt>
              <dd className="font-medium text-[#0f2537]">{confirmed.doctor}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#526878]">Location</dt>
              <dd className="text-right font-medium text-[#0f2537]">
                {confirmed.chamber}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#526878]">Schedule</dt>
              <dd className="font-medium text-[#0f2537] tabular-nums">
                {confirmed.date} · {confirmed.timeSlot}
              </dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={onClose}
            className="mt-6 w-full cursor-pointer bg-[#0583b9] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#036995]"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-6 sm:px-8" noValidate>
          {error && (
            <div
              role="alert"
              className="border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] text-red-700"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="appt-name"
                className="mb-1 block text-[12.5px] font-medium text-[#0f2537]"
              >
                Full Name *
              </label>
              <input
                id="appt-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Miller"
                className="w-full border border-slate-300 px-3.5 py-2.5 text-[13.5px] text-[#0f2537] focus:border-[#0583b9] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="appt-phone"
                className="mb-1 block text-[12.5px] font-medium text-[#0f2537]"
              >
                Phone Number *
              </label>
              <input
                id="appt-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(555) 234-5678"
                className="w-full border border-slate-300 px-3.5 py-2.5 text-[13.5px] text-[#0f2537] focus:border-[#0583b9] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="appt-email"
              className="mb-1 block text-[12.5px] font-medium text-[#0f2537]"
            >
              Email Address *
            </label>
            <input
              id="appt-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane.miller@example.com"
              className="w-full border border-slate-300 px-3.5 py-2.5 text-[13.5px] text-[#0f2537] focus:border-[#0583b9] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="appt-doctor"
                className="mb-1 block text-[12.5px] font-medium text-[#0f2537]"
              >
                Specialist
              </label>
              <select
                id="appt-doctor"
                value={doctor}
                onChange={(e) => setDoctor(e.target.value)}
                className="w-full border border-slate-300 bg-white px-3.5 py-2.5 text-[13.5px] text-[#0f2537] focus:border-[#0583b9] focus:outline-none"
              >
                <option value="Dr. Harper Emily">Dr. Harper Emily</option>
                {SPECIALISTS.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="appt-chamber"
                className="mb-1 block text-[12.5px] font-medium text-[#0f2537]"
              >
                Medical Chamber
              </label>
              <select
                id="appt-chamber"
                value={chamber}
                onChange={(e) => setChamber(e.target.value)}
                className="w-full border border-slate-300 bg-white px-3.5 py-2.5 text-[13.5px] text-[#0f2537] focus:border-[#0583b9] focus:outline-none"
              >
                {CHAMBERS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.location} — {c.hospital}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="appt-date"
                className="mb-1 flex items-center gap-1.5 text-[12.5px] font-medium text-[#0f2537]"
              >
                <Calendar className="h-3.5 w-3.5 text-[#0583b9]" aria-hidden="true" />
                <span>Preferred Date *</span>
              </label>
              <input
                id="appt-date"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border border-slate-300 px-3.5 py-2.5 text-[13.5px] text-[#0f2537] focus:border-[#0583b9] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="appt-slot"
                className="mb-1 flex items-center gap-1.5 text-[12.5px] font-medium text-[#0f2537]"
              >
                <Clock className="h-3.5 w-3.5 text-[#0583b9]" aria-hidden="true" />
                <span>Preferred Time</span>
              </label>
              <select
                id="appt-slot"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full border border-slate-300 bg-white px-3.5 py-2.5 text-[13.5px] text-[#0f2537] focus:border-[#0583b9] focus:outline-none"
              >
                <option value="08:30 AM">08:30 AM</option>
                <option value="09:30 AM">09:30 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="04:00 PM">04:00 PM</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="appt-notes"
              className="mb-1 block text-[12.5px] font-medium text-[#0f2537]"
            >
              Reason for Visit (Optional)
            </label>
            <textarea
              id="appt-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Annual physical, follow-up consultation, lab review..."
              className="w-full border border-slate-300 px-3.5 py-2 text-[13.5px] text-[#0f2537] focus:border-[#0583b9] focus:outline-none"
            />
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer border border-slate-300 px-5 py-2.5 text-[13px] font-medium text-[#526878] transition-colors hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="cursor-pointer bg-[#0583b9] px-7 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#036995]"
            >
              Confirm Booking
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
};

export const CertificateModal: React.FC<{
  item: AchievementItem;
  onClose: () => void;
}> = ({ item, onClose }) => (
  <ModalShell onClose={onClose} title={item.certificateTitle} maxWidth="max-w-lg">
    <div className="p-6 sm:p-8">
      <div className="border-2 border-[#0583b9]/30 bg-slate-50/70 p-6 text-center sm:p-8">
        <Award className="mx-auto h-10 w-10 text-[#0583b9]" aria-hidden="true" />
        <p className="mt-3 text-[11.5px] font-medium tracking-wide text-[#0583b9] tabular-nums">
          Conferred {item.year} · {item.institution}
        </p>
        <h2 className="mt-2 font-display text-[22px] font-semibold text-[#0f2537]">
          {item.degree}
        </h2>
        <div className="mx-auto my-4 h-px w-20 bg-[#0583b9]/40" />
        <p className="text-[13.5px] font-medium text-[#0f2537]">
          Presented to Dr. Harper Emily
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-[#526878]">
          {item.description}
        </p>
        <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 text-[11.5px] text-[#526878]">
          <span>{item.institution} Board</span>
          <span className="font-medium text-[#0f2537] tabular-nums">
            Registry #{item.year}-408
          </span>
        </div>
      </div>
      <div className="mt-5 flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer bg-[#0583b9] px-6 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#036995]"
        >
          Close
        </button>
      </div>
    </div>
  </ModalShell>
);

export const DoctorBioModal: React.FC<{
  onClose: () => void;
  onBook: () => void;
}> = ({ onClose, onBook }) => (
  <ModalShell onClose={onClose} title="About Dr. Harper Emily" maxWidth="max-w-2xl">
    <div className="grid grid-cols-1 sm:grid-cols-12">
      <div className="bg-[#0583b9] sm:col-span-5">
        <img
          src={MEDIA.heroDoctor}
          alt="Dr. Harper Emily portrait"
          referrerPolicy="no-referrer"
          className="h-64 w-full object-cover object-top sm:h-full"
        />
      </div>
      <div className="p-6 sm:col-span-7 sm:p-8">
        <p className="text-[12px] font-medium text-[#0583b9]">
          MBBS · FCPS · MACP
        </p>
        <h2 className="mt-1 font-display text-[26px] font-semibold text-[#0f2537]">
          Dr. Harper Emily
        </h2>
        <p className="mt-3 text-[13.5px] leading-[1.7] text-[#526878]">
          With over 25 years of dedicated clinical practice across family medicine,
          preventive diagnostics, and internal care, Dr. Harper Emily leads the Sanara
          medical team in delivering attentive, evidence-based healthcare for every stage
          of life.
        </p>
        <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-[13px] text-[#0f2537]">
          <li className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0583b9]" />
            <span>Senior Attending Physician, Lisbon Hospital — New York</span>
          </li>
          <li className="flex items-start gap-2">
            <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#0583b9]" />
            <span>New York Medical College Alumni · 170+ Honors</span>
          </li>
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onBook();
            }}
            className="cursor-pointer bg-[#0583b9] px-6 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#036995]"
          >
            Book Consultation
          </button>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer border border-slate-300 px-5 py-2.5 text-[13px] font-medium text-[#526878] transition-colors hover:bg-slate-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </ModalShell>
);

export const TestimonialModal: React.FC<{
  item: PatientTestimonial;
  onClose: () => void;
}> = ({ item, onClose }) => (
  <ModalShell onClose={onClose} title={item.condition} maxWidth="max-w-lg">
    <div className="overflow-hidden">
      <div className="h-56 w-full overflow-hidden bg-slate-100">
        <img
          src={item.image}
          alt={item.patientName}
          referrerPolicy="no-referrer"
          style={{ objectPosition: item.imagePosition }}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="p-6 sm:p-8">
        <p className="text-[12px] font-medium text-[#0583b9]">
          {item.role} · {item.patientName}
        </p>
        <h2 className="mt-1 font-display text-[22px] font-semibold text-[#0f2537]">
          {item.condition}
        </h2>
        <blockquote className="mt-4 text-[14px] leading-[1.72] text-[#526878]">
          &ldquo;{item.fullQuote}&rdquo;
        </blockquote>
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer bg-[#0583b9] px-6 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#036995]"
          >
            Close Story
          </button>
        </div>
      </div>
    </div>
  </ModalShell>
);

export const VirtualTourModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const current = VIRTUAL_TOUR_SLIDES[slideIdx];

  const prev = () =>
    setSlideIdx((i) => (i - 1 + VIRTUAL_TOUR_SLIDES.length) % VIRTUAL_TOUR_SLIDES.length);
  const next = () => setSlideIdx((i) => (i + 1) % VIRTUAL_TOUR_SLIDES.length);

  return (
    <ModalShell onClose={onClose} title="Virtual Clinic Tour" maxWidth="max-w-3xl">
      <div className="bg-[#0f2537] text-white">
        <div className="relative h-[260px] w-full overflow-hidden sm:h-[400px]">
          <img
            src={current.image}
            alt={current.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <button
            type="button"
            onClick={prev}
            aria-label="Previous clinic view"
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center bg-slate-950/60 text-white transition-colors hover:bg-slate-950/85"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next clinic view"
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center bg-slate-950/60 text-white transition-colors hover:bg-slate-950/85"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-7">
          <div>
            <p className="text-[12px] font-medium text-cerulean-100 tabular-nums">
              Stop 0{slideIdx + 1} / 0{VIRTUAL_TOUR_SLIDES.length}
            </p>
            <h2 className="mt-1 font-display text-[22px] font-semibold text-white">
              {current.title}
            </h2>
            <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-white/80">
              {current.description}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 cursor-pointer border border-white/50 px-5 py-2 text-[12.5px] font-medium text-white transition-colors hover:bg-white hover:text-[#0f2537]"
          >
            Close Tour
          </button>
        </div>
      </div>
    </ModalShell>
  );
};
