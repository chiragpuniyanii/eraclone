import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollProvider, useScrollProgress } from './hooks/useScrollProgress';
import { Preloader } from './components/Preloader/Preloader';
import { Header } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import { Introduction } from './components/Introduction/Introduction';
import { Architecture } from './components/Architecture/Architecture';
import { BuildingRotationSection } from './components/Architecture/BuildingRotationSection';
import { Lifestyle } from './components/Lifestyle/Lifestyle';
import { Location } from './components/Location/Location';
import { Map3DModal } from './components/Location/Map3DModal';
import { Amenities } from './components/Amenities/Amenities';
import { Interiors } from './components/Interiors/Interiors';
import { Apartments } from './components/Apartments/Apartments';
import { CallToAction } from './components/Contact/CallToAction';
import { ContactModal } from './components/Contact/ContactModal';
import { Footer } from './components/Footer/Footer';
import { Apartment } from './data/projectData';

export const AppContent: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [callModalOpen, setCallModalOpen] = useState(false);
  const [mapModalOpen, setMapModalOpen] = useState(false);
  const [mapModalMode, setMapModalMode] = useState<'map' | 'tour'>('map');
  const [selectedApartment, setSelectedApartment] = useState<Apartment | null>(null);
  const { lenis } = useScrollProgress();

  useEffect(() => {
    if (!loading) {
      const t = setTimeout(() => ScrollTrigger.refresh(), 100);
      return () => clearTimeout(t);
    }
  }, [loading]);

  const handleOpenApartmentInquiry = (apt: Apartment) => {
    setSelectedApartment(apt);
    setCallModalOpen(true);
  };

  const handleOpenGeneralCall = () => {
    setSelectedApartment(null);
    setCallModalOpen(true);
  };

  const handleOpenMap3D = (mode: 'map' | 'tour' = 'map') => {
    setMapModalMode(mode);
    setMapModalOpen(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { duration: 1.35 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-root">
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      <Header
        onOpenApartments={() => scrollToSection('plans')}
        onRequestCall={handleOpenGeneralCall}
        onOpenTour={() => handleOpenMap3D('tour')}
      />

      <main>
        <Hero
          onOpenApartments={() => scrollToSection('plans')}
          onOpenLocation={() => handleOpenMap3D('map')}
        />

        <Introduction />

        <Architecture />

        <BuildingRotationSection />

        <Lifestyle onOpenMap3D={() => handleOpenMap3D('map')} />

        <Location />

        <Amenities />

        <Interiors />

        <Apartments
          onRequestSpecificApartment={handleOpenApartmentInquiry}
          onOpenVisualMap={() => handleOpenMap3D('tour')}
        />

        <CallToAction onRequestCall={handleOpenGeneralCall} />
      </main>

      <Footer onRequestCall={handleOpenGeneralCall} />

      <ContactModal
        isOpen={callModalOpen}
        onClose={() => setCallModalOpen(false)}
        selectedApartment={selectedApartment}
      />

      <Map3DModal
        isOpen={mapModalOpen}
        initialMode={mapModalMode}
        onClose={() => setMapModalOpen(false)}
        onSelectApartments={() => scrollToSection('plans')}
      />
    </div>
  );
};

export const App: React.FC = () => {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
  }, []);

  return (
    <ScrollProvider>
      <AppContent />
    </ScrollProvider>
  );
};
