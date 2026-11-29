import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './Hero.css';

export const Hero: React.FC<{
  onOpenApartments: () => void;
  onOpenLocation: () => void;
}> = ({ onOpenLocation }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [cookiesAccepted, setCookiesAccepted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      sectionRef.current?.classList.add('hero--revealed');
    }, 180);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero" id="hero" ref={sectionRef}>
      {/* Botanical symmetrical Art Deco SVG lines + center horizontal rule matching era.estate */}
      <svg
        className="hero__botanical-svg"
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="heroLineGrad" x1="720" y1="60" x2="720" y2="860" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#cf8f7d" stopOpacity="0.02" />
            <stop offset="50%" stopColor="#cf8f7d" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#cf8f7d" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="heroHorizGrad" x1="180" y1="540" x2="1260" y2="540" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f8f0e8" stopOpacity="0.05" />
            <stop offset="50%" stopColor="#f8f0e8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#f8f0e8" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Central stem */}
        <line x1="720" y1="90" x2="720" y2="900" stroke="url(#heroLineGrad)" strokeWidth="1" />
        {/* Upper fan curves */}
        <path d="M720 350 C720 220 820 145 920 80" stroke="url(#heroLineGrad)" strokeWidth="1" />
        <path d="M720 350 C720 220 620 145 520 80" stroke="url(#heroLineGrad)" strokeWidth="1" />
        {/* Mid fan curves */}
        <path d="M720 600 C720 430 880 310 1120 150" stroke="url(#heroLineGrad)" strokeWidth="1" />
        <path d="M720 600 C720 430 560 310 320 150" stroke="url(#heroLineGrad)" strokeWidth="1" />
        {/* Lower fan curves */}
        <path d="M720 870 C720 710 920 570 1180 410" stroke="url(#heroLineGrad)" strokeWidth="1" />
        <path d="M720 870 C720 710 520 570 260 410" stroke="url(#heroLineGrad)" strokeWidth="1" />
        <path d="M720 900 C780 830 920 740 1060 660" stroke="url(#heroLineGrad)" strokeWidth="0.8" />
        <path d="M720 900 C660 830 520 740 380 660" stroke="url(#heroLineGrad)" strokeWidth="0.8" />
        {/* Horizontal axis rule through OF --- ART */}
        <line x1="185" y1="542" x2="1245" y2="542" stroke="url(#heroHorizGrad)" strokeWidth="1" />
      </svg>

      {/* Main Split Headline: PLACE / OF (left, beige) + ART (right, rose-gold vertical gradient) */}
      <h1 className="hero__headline" aria-label="Place of art">
        <span className="hero__row hero__row--top">
          <span className="hero__word hero__word--place">PLACE</span>
        </span>
        <span className="hero__row hero__row--bottom">
          <span className="hero__word hero__word--of">OF</span>
          <span className="hero__word hero__word--art">ART</span>
        </span>
      </h1>

      {/* Subtitle — top-right beside PLACE */}
      <p className="hero__subtitle">THE PLACE WHERE LIFE BECOMES ART</p>

      {/* Bottom-left rose-gold circular scroll cue */}
      <button
        className="hero__scroll-btn"
        aria-label="Scroll to next section"
        onClick={() => {
          document.getElementById('art-deco')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <ChevronDown size={16} strokeWidth={1.8} />
      </button>

      {/* Bottom-center subtle cookie pill matching era.estate */}
      {!cookiesAccepted && (
        <div className="hero__cookie-pill">
          <span className="hero__cookie-text">
            This website uses <span className="hero__cookie-accent">cookies</span>
          </span>
          <button
            type="button"
            className="hero__cookie-accept"
            onClick={() => setCookiesAccepted(true)}
          >
            ACCEPT
          </button>
        </div>
      )}

      {/* Bottom-right 3D-MAP rose-gold gradient pill with white 3D orbit badge + tower cluster cutout */}
      <button className="hero__map-btn" onClick={onOpenLocation} aria-label="Open interactive 3D Map">
        <span className="hero__map-3d-badge">
          <span className="hero__map-3d-text">3D</span>
          <svg className="hero__map-3d-orbit" width="24" height="10" viewBox="0 0 24 10" fill="none">
            <path d="M2 3C2 6 6.5 8.5 12 8.5C17.5 8.5 22 6 22 3" stroke="#051936" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M19.5 1.5L22 3L19.5 4.8" stroke="#051936" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="hero__map-label">3D-MAP</span>
        <span className="hero__map-towers">
          <img
            src="/assets/renders/era_towers_cluster.jpg"
            alt="ERA Towers 3D"
            className="hero__map-towers-img"
          />
        </span>
      </button>
    </section>
  );
};
