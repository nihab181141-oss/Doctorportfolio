import heroDoctorImg from '../assets/images/hero_doctor_harper_1798599856227.jpg';
import clinicConsultationImg from '../assets/images/clinic_consultation_wide_1798599856697.jpg';
import telemedicineImg from '../assets/images/telemedicine_laptop_1798599858461.jpg';
import virtualTourImg from '../assets/images/clinic_virtual_tour_1798599858944.jpg';
import rehabTherapyImg from '../assets/images/rehab_therapy_care_1798599859634.jpg';
import specialistDoctorImg from '../assets/images/specialist_doctor_portrait_1798599860074.jpg';

export const MEDIA = {
  heroDoctor: heroDoctorImg,
  clinicConsultation: clinicConsultationImg,
  telemedicine: telemedicineImg,
  virtualTour: virtualTourImg,
  rehabTherapy: rehabTherapyImg,
  specialistDoctor: specialistDoctorImg,
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Contacts', href: '#chambers' },
] as const;

export const CONTACT_INFO = {
  brand: 'Sanara',
  address: '181 Mercer Street, New York, NY 10012, United States',
  email: 'info@sanaramedical.com',
  phoneDisplay: '+(888)-895-6949',
  phoneClean: '8888956949',
  hotlineDisplay: '(888)-895-6949',
} as const;

export const OPENING_HOURS = [
  { day: 'Monday – Thursday', hours: '8:00 AM - 5:30 PM' },
  { day: 'Saturday', hours: '9:00 AM - 4:30 PM' },
  { day: 'Wednesday', hours: '8:00 AM - 6:30 PM' },
  { day: 'Friday', hours: '8:00 AM - 6:30 PM' },
] as const;

export const DOCTOR_HIGHLIGHTS = [
  'Monthly Checkups',
  'Primary Health Care',
  'Caring Medical Team',
  'Outpatient Surgery',
] as const;

export interface ChamberItem {
  id: string;
  location: string;
  hospital: string;
  contactNo: string;
  officeNo: string;
  schedule: string;
}

export const CHAMBERS: ChamberItem[] = [
  {
    id: 'ny',
    location: 'New York USA',
    hospital: 'Lisbon Hospital',
    contactNo: '+(888)-895-6949',
    officeNo: '176',
    schedule: 'Mon – Thu · 8:00 AM - 5:30 PM',
  },
  {
    id: 'atl',
    location: 'Atlanta, GA',
    hospital: 'Kindred Hospital',
    contactNo: '+(999)-857-64454',
    officeNo: '420',
    schedule: 'Wed & Fri · 8:00 AM - 6:30 PM',
  },
  {
    id: 'vel',
    location: 'Indian Vellore',
    hospital: 'Christian Medical College',
    contactNo: '+91-548-1457-890',
    officeNo: '175',
    schedule: 'Bi-monthly Visiting Clinic',
  },
  {
    id: 'mel',
    location: 'Melbourne, Australia',
    hospital: 'Angliss Hospital',
    contactNo: '(03) 9545-64771',
    officeNo: '376',
    schedule: 'Quarterly Consultation Panel',
  },
];

export const STATS = [
  { value: '170+', label: 'Awards Winning' },
  { value: '2520+', label: 'Health Departments' },
  { value: '120+', label: 'Medical Researched' },
  { value: '140+', label: 'Happy Patients' },
] as const;

export interface AchievementItem {
  id: string;
  year: string;
  degree: string;
  institution: string;
  description: string;
  certificateTitle: string;
  accentColor: string;
  variant: 'classic' | 'teal' | 'seal' | 'modern';
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-1',
    year: '2001',
    degree: 'Bachelor of Medicine Bachelor of Surgery',
    institution: 'London Medical',
    description:
      'Honored with clinical distinction for foundational diagnostics, internal care ethics, and patient-first family practice.',
    certificateTitle: 'MBBS Honours Diploma — London Medical School',
    accentColor: '#0583b9',
    variant: 'classic',
  },
  {
    id: 'ach-2',
    year: '2004',
    degree: 'Fellow of the College of Physicians & Surgeons',
    institution: 'India Medical',
    description:
      'Awarded fellowship recognition for advanced residency leadership across complex outpatient and diagnostic care.',
    certificateTitle: 'FCPS Fellowship Certificate — Internal Medicine',
    accentColor: '#036995',
    variant: 'teal',
  },
  {
    id: 'ach-3',
    year: '2008',
    degree: 'Master Of Arts In Christian Education',
    institution: 'London Medical',
    description:
      'Recognized for advancing compassionate healthcare communication, community outreach, and ethical medical mentoring.',
    certificateTitle: 'Master of Arts & Clinical Ethics Citation',
    accentColor: '#0a87bd',
    variant: 'seal',
  },
  {
    id: 'ach-4',
    year: '2012',
    degree: 'Bachelor of Ayurvedic Medicine and Surgery',
    institution: 'Australia Medical',
    description:
      'Integrated holistic wellness research with evidence-based preventive medicine for long-term chronic care recovery.',
    certificateTitle: 'Integrative Preventive Care Certification',
    accentColor: '#02587e',
    variant: 'modern',
  },
];

export interface PatientTestimonial {
  id: string;
  role: string;
  condition: string;
  patientName: string;
  excerpt: string;
  fullQuote: string;
  image: string;
  imagePosition: string;
  imageScale?: string;
}

export const TESTIMONIALS: PatientTestimonial[] = [
  {
    id: 't1',
    role: 'My Patient',
    condition: "Addison's Disease",
    patientName: 'Arthur Bennett',
    excerpt:
      'In Addison disease, the adrenal gland is damaged and not enough cortisol and aldosterone.',
    fullQuote:
      'After months of unexplained fatigue, Dr. Harper Emily pinpointed my adrenal deficiency within two visits. Her steady follow-up plan restored my daily energy and gave my family genuine peace of mind.',
    image: clinicConsultationImg,
    imagePosition: '36% 24%',
    imageScale: 'scale-125',
  },
  {
    id: 't2',
    role: 'My Patient',
    condition: 'Allergic Rhinitis',
    patientName: 'Clara Morales',
    excerpt:
      'Allergies can be relieved by taking decongestants, such as nasal sprays or oral tablets.',
    fullQuote:
      'Through targeted testing and telehealth check-ins, I finally overcame years of seasonal breathing discomfort. Every consultation felt unrushed, warm, and genuinely focused on my comfort.',
    image: telemedicineImg,
    imagePosition: '55% 22%',
    imageScale: 'scale-125',
  },
  {
    id: 't3',
    role: 'My Patient',
    condition: "Alzheimer's Disease",
    patientName: 'Walter Graham',
    excerpt:
      "Alzheimer's disease is a progressive neurologic disorder that gradually affects memory.",
    fullQuote:
      'Dr. Emily and her rehabilitation team created a compassionate care routine for our father. Their patience, structured mobility sessions, and clear communication supported our whole family.',
    image: rehabTherapyImg,
    imagePosition: '66% 22%',
    imageScale: 'scale-130',
  },
  {
    id: 't4',
    role: 'My Patient',
    condition: 'Acute Cholecystitis',
    patientName: 'Marcus Reid',
    excerpt:
      'Targeted evaluation of the abdomen quickly addresses tenderness and supports swift recovery.',
    fullQuote:
      'From urgent diagnostics to outpatient recovery planning, the Sanara clinic coordinated everything seamlessly. I was back on my feet weeks sooner than expected.',
    image: clinicConsultationImg,
    imagePosition: '68% 45%',
    imageScale: 'scale-125',
  },
];

export interface HealthcareExperience {
  id: string;
  kicker: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  imagePosition: string;
}

export const HEALTHCARE_EXPERIENCES: HealthcareExperience[] = [
  {
    id: 'rehab',
    kicker: 'Family',
    title: 'Rehabilitation Therapy',
    description:
      'This type of therapy helps people of all ages return to everyday activities through guided exercises, manual care, assistive devices, and compassionate education.',
    highlights: ['Post-surgical mobility', 'Guided strength recovery', 'Senior balance coaching'],
    image: rehabTherapyImg,
    imagePosition: 'center center',
  },
  {
    id: 'consult',
    kicker: 'Clinical',
    title: 'Internal Diagnostics',
    description:
      'Comprehensive physical examinations paired with coordinated lab insights help detect health changes early and tailor effective long-term treatment plans.',
    highlights: ['Preventive blood panels', 'Cardiopulmonary checks', 'Same-week care reviews'],
    image: clinicConsultationImg,
    imagePosition: 'center center',
  },
  {
    id: 'telehealth',
    kicker: 'Digital',
    title: '24/7 Telemedicine Care',
    description:
      'Speak directly with qualified Sanara physicians from home for symptom evaluations, medication renewals, and ongoing chronic care consultations.',
    highlights: ['Secure video appointments', 'Direct prescription delivery', 'Rapid follow-up notes'],
    image: telemedicineImg,
    imagePosition: 'center center',
  },
];

export interface SpecialistDoctor {
  id: string;
  name: string;
  specialty: string;
  origin: string;
  experience: string;
  hospital: string;
  image: string;
  imagePosition: string;
  bio: string;
}

export const SPECIALISTS: SpecialistDoctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Matthew David',
    specialty: 'Psychiatrist and Behavioral Specialist',
    origin: 'Austrian',
    experience: '25 Years',
    hospital: 'Henry Ford Medical Center',
    image: specialistDoctorImg,
    imagePosition: 'center top',
    bio: 'Over two decades supporting family mental health, stress resilience, and collaborative behavioral medicine.',
  },
  {
    id: 'doc-2',
    name: 'Dr. Jayden William',
    specialty: 'Pulmonary Disease, Critical Care Medicine',
    origin: 'American',
    experience: '20 Years',
    hospital: 'Norton & Monroe VA Medical Center',
    image: clinicConsultationImg,
    imagePosition: '70% 25%',
    bio: 'Specializes in respiratory diagnostics, chronic asthma management, and inpatient critical recovery.',
  },
  {
    id: 'doc-3',
    name: 'Dr. Lucas Jacob',
    specialty: 'Pediatrics and Preventive Care',
    origin: 'London',
    experience: '30 Years',
    hospital: 'Ormond St. Medical Faculty Foundation',
    image: specialistDoctorImg,
    imagePosition: 'center 15%',
    bio: 'Dedicated to newborn wellness, childhood immunizations, and multi-generational preventive guidance.',
  },
  {
    id: 'doc-4',
    name: 'Dr. Josephine Bella',
    specialty: 'Family Medicine, Geriatric Medicine',
    origin: 'Indian',
    experience: '25 Years',
    hospital: 'University Health Sciences & GMC Hospital',
    image: heroDoctorImg,
    imagePosition: 'center 12%',
    bio: 'Focused on compassionate senior care, chronic disease stabilization, and holistic family consultations.',
  },
  {
    id: 'doc-5',
    name: 'Dr. Lovely Dippka',
    specialty: 'Critical Care Medicine',
    origin: 'Austrian',
    experience: '25 Years',
    hospital: 'University Health Sciences & GMC Hospital',
    image: telemedicineImg,
    imagePosition: '56% 18%',
    bio: 'Leads rapid diagnostic triage, telemedicine escalation protocols, and post-acute outpatient recovery.',
  },
];

export const VIRTUAL_TOUR_SLIDES = [
  {
    id: 'tour-1',
    title: 'Main Corridor & Quiet Lounge',
    description:
      'Sunlit terrazzo walkways, warm walnut treatment doors, and calm acoustic waiting areas designed to put patients and families at ease.',
    image: virtualTourImg,
  },
  {
    id: 'tour-2',
    title: 'Outpatient Consultation Suite',
    description:
      'Private diagnostic rooms equipped for unrushed multidisciplinary examinations with doctors, specialists, and nursing staff.',
    image: clinicConsultationImg,
  },
  {
    id: 'tour-3',
    title: 'Physical Rehabilitation Studio',
    description:
      'Dedicated daylight physiotherapy area featuring guided strength equipment and one-on-one mobility recovery supervision.',
    image: rehabTherapyImg,
  },
  {
    id: 'tour-4',
    title: 'Digital Telehealth Consultation Hub',
    description:
      'Connected consultation suite supporting 24/7 video appointments, rapid lab reviews, and electronic prescription coordination.',
    image: telemedicineImg,
  },
] as const;
