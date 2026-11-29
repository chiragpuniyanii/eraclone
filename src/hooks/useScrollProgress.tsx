import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollContextType {
  lenis: Lenis | null;
  scrollY: number;
  heroProgress: number;
  flightProgress: number;
  rotationProgress: number;
  zoomProgress: number;
  mapProgress: number;
}

const ScrollContext = createContext<ScrollContextType>({
  lenis: null,
  scrollY: 0,
  heroProgress: 0,
  flightProgress: 0,
  rotationProgress: 0,
  zoomProgress: 0,
  mapProgress: 0
});

export const useScrollProgress = () => useContext(ScrollContext);

export const ScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const [heroProgress, setHeroProgress] = useState(0);
  const [flightProgress, setFlightProgress] = useState(0);
  const [rotationProgress, setRotationProgress] = useState(0);
  const [zoomProgress, setZoomProgress] = useState(0);
  const [mapProgress, setMapProgress] = useState(0);

  useEffect(() => {
    // 1. Initialize Lenis Smooth Scrolling
    const lenisInstance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95
    });

    setLenis(lenisInstance);

    // 2. Synchronize Lenis with GSAP ScrollTrigger
    lenisInstance.on('scroll', (e: any) => {
      ScrollTrigger.update();
      setScrollY(e.scroll);
    });

    const tick = (time: number) => {
      lenisInstance.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // 3. Scroll progress trackers paired with CSS position: sticky sections (no GSAP pin-spacer blank gaps)
    const triggers: ScrollTrigger[] = [];

    triggers.push(
      ScrollTrigger.create({
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => setHeroProgress(self.progress)
      })
    );

    triggers.push(
      ScrollTrigger.create({
        trigger: '#cinematic-rotation-section',
        start: 'top 25%',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => setRotationProgress(self.progress)
      })
    );

    triggers.push(
      ScrollTrigger.create({
        trigger: '#location',
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => setMapProgress(self.progress)
      })
    );

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);
    const timeout = setTimeout(() => ScrollTrigger.refresh(), 400);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener('load', handleLoad);
      gsap.ticker.remove(tick);
      triggers.forEach((t) => t.kill());
      lenisInstance.destroy();
    };
  }, []);

  const value = useMemo(
    () => ({
      lenis,
      scrollY,
      heroProgress,
      flightProgress,
      rotationProgress,
      zoomProgress,
      mapProgress
    }),
    [lenis, scrollY, heroProgress, flightProgress, rotationProgress, zoomProgress, mapProgress]
  );

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
};
