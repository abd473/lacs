import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ImpactSection } from './components/ImpactSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { VisionSection } from './components/VisionSection';
import { SERVICES, type ServiceCategory, type ServiceProgram } from './data/lacsContent';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [selectedProgramId, setSelectedProgramId] = useState<string>(SERVICES[0].id);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (service: ServiceProgram) => {
    setSelectedProgramId(service.id);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F9F7] text-[#141815]">
      <Navbar onPrimaryAction={() => scrollToSection('contact')} />

      <main className="flex-1">
        <HeroSection
          onExploreServices={() => scrollToSection('services')}
          onReadVision={() => scrollToSection('vision')}
        />

        <VisionSection />

        <ServicesSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectService={handleSelectService}
        />

        <ImpactSection />

        <ContactSection
          selectedProgramId={selectedProgramId}
          onProgramChange={setSelectedProgramId}
        />
      </main>

      <Footer />
    </div>
  );
}
