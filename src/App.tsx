import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroAndStrip } from './components/HeroAndStrip';
import { AboutAndChambers } from './components/AboutAndChambers';
import { ProofAndTestimonials } from './components/ProofAndTestimonials';
import { CareAndTeam } from './components/CareAndTeam';
import { Footer } from './components/Footer';
import {
  AppointmentModal,
  CertificateModal,
  DoctorBioModal,
  TestimonialModal,
  VirtualTourModal,
} from './components/Modals';
import type {
  AchievementItem,
  ChamberItem,
  PatientTestimonial,
  SpecialistDoctor,
} from './data/siteData';

export default function App() {
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [selectedChamberId, setSelectedChamberId] = useState<string | undefined>(
    undefined
  );
  const [selectedDoctorName, setSelectedDoctorName] = useState<string | undefined>(
    undefined
  );
  const [bioOpen, setBioOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [activeCertificate, setActiveCertificate] = useState<AchievementItem | null>(
    null
  );
  const [activeTestimonial, setActiveTestimonial] =
    useState<PatientTestimonial | null>(null);

  const openGeneralAppointment = () => {
    setSelectedChamberId(undefined);
    setSelectedDoctorName('Dr. Harper Emily');
    setAppointmentOpen(true);
  };

  const openChamberAppointment = (chamber: ChamberItem) => {
    setSelectedChamberId(chamber.id);
    setSelectedDoctorName('Dr. Harper Emily');
    setAppointmentOpen(true);
  };

  const openDoctorAppointment = (doctor: SpecialistDoctor) => {
    setSelectedChamberId(undefined);
    setSelectedDoctorName(doctor.name);
    setAppointmentOpen(true);
  };

  return (
    <div className="min-h-screen w-full bg-[#0583b9] text-white">
      <Navbar onOpenAppointment={openGeneralAppointment} />

      <main>
        <HeroAndStrip onOpenAppointment={openGeneralAppointment} />
        <AboutAndChambers
          onOpenBioModal={() => setBioOpen(true)}
          onSelectChamber={openChamberAppointment}
        />
        <ProofAndTestimonials
          onOpenCertificate={setActiveCertificate}
          onOpenTestimonial={setActiveTestimonial}
        />
        <CareAndTeam
          onOpenVirtualTour={() => setTourOpen(true)}
          onBookWithDoctor={openDoctorAppointment}
        />
      </main>

      <Footer onOpenAppointment={openGeneralAppointment} />

      {appointmentOpen && (
        <AppointmentModal
          initialChamberId={selectedChamberId}
          initialDoctorName={selectedDoctorName}
          onClose={() => setAppointmentOpen(false)}
        />
      )}

      {bioOpen && (
        <DoctorBioModal
          onClose={() => setBioOpen(false)}
          onBook={openGeneralAppointment}
        />
      )}

      {tourOpen && <VirtualTourModal onClose={() => setTourOpen(false)} />}

      {activeCertificate && (
        <CertificateModal
          item={activeCertificate}
          onClose={() => setActiveCertificate(null)}
        />
      )}

      {activeTestimonial && (
        <TestimonialModal
          item={activeTestimonial}
          onClose={() => setActiveTestimonial(null)}
        />
      )}
    </div>
  );
}
