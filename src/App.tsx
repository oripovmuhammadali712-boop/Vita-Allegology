import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InteractiveSearch } from './components/InteractiveSearch';
import { DiagnosticsBento } from './components/DiagnosticsBento';
import { PollenCalendar } from './components/PollenCalendar';
import { SpecialistsSection } from './components/SpecialistsSection';
import { AppointmentSection } from './components/AppointmentSection';
import { Footer } from './components/Footer';

export default function App() {
  const [heroSearchTrigger, setHeroSearchTrigger] = useState<{
    query: string;
    nonce: number;
  }>({ query: '', nonce: 0 });
  const [symptomIdsFilter, setSymptomIdsFilter] = useState<string[] | null>(null);
  const [bookingTopic, setBookingTopic] = useState('');
  const [bookingSpecialist, setBookingSpecialist] = useState('');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHeroSearch = (query: string) => {
    setSymptomIdsFilter(null);
    setHeroSearchTrigger({ query, nonce: Date.now() });
    scrollToSection('qidiruv');
  };

  const handleFilterBySymptoms = (relatedIds: string[]) => {
    setHeroSearchTrigger({ query: '', nonce: Date.now() });
    setSymptomIdsFilter(relatedIds);
    scrollToSection('qidiruv');
  };

  const handleBookWithTopic = (topic: string) => {
    setBookingTopic(topic);
    scrollToSection('boglanish');
  };

  const handleBookWithSpecialist = (specialistName: string) => {
    setBookingSpecialist(specialistName);
    scrollToSection('boglanish');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8FBFD] text-slate-900">
        <Navbar onBookClick={() => scrollToSection('boglanish')} />
        <main className="flex-1">
          <HeroSection
            onHeroSearch={handleHeroSearch}
            onBookClick={() => scrollToSection('boglanish')}
          />
          <InteractiveSearch
            externalSearchTrigger={heroSearchTrigger}
            externalIdsFilter={symptomIdsFilter}
            onClearExternalIds={() => setSymptomIdsFilter(null)}
            onSelectForBooking={handleBookWithTopic}
          />
          <DiagnosticsBento onBookService={handleBookWithTopic} />
          <PollenCalendar onFilterBySymptoms={handleFilterBySymptoms} />
          <SpecialistsSection onSelectSpecialist={handleBookWithSpecialist} />
          <AppointmentSection
            preselectedTopic={bookingTopic}
            preselectedSpecialist={bookingSpecialist}
          />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
