import React, { useState, useEffect } from 'react';
import { X, ChevronRight, Heart } from 'lucide-react';
import './Header.css';

export const Header: React.FC<{
  onOpenApartments: () => void;
  onRequestCall: () => void;
  onOpenTour: () => void;
}> = ({ onOpenApartments, onRequestCall, onOpenTour }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About the project', href: '#art-deco' },
    { label: 'Location', href: '#joy' },
    { label: '3D-map', href: '#location' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'Amenities', href: '#touch' },
    { label: 'Interiors', href: '#interiors' },
    { label: 'Apartments', href: '#plans' },
    { label: 'How to buy', href: '#plans' },
    { label: 'Construction progress', href: '#contacts' },
    { label: 'Developer', href: '#contacts' },
    { label: 'Contacts', href: '#contacts' }
  ];

  return (
    <>
      <header className={`era-header ${scrolled ? 'era-header--scrolled' : ''}`}>
        {/* Left cluster: MENU (solid gradient) + SELECT APARTMENT (outline) + VIRTUAL TOUR (outline) */}
        <div className="era-header__left">
          <button
            className="era-header__pill era-header__pill--primary"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            <span className="era-header__hamburger">
              <span className="era-header__hamburger-line" />
              <span className="era-header__hamburger-line" />
            </span>
            <span className="era-header__pill-label">MENU</span>
          </button>

          <button className="era-header__pill era-header__pill--outline era-header__pill--desktop" onClick={onOpenApartments}>
            <span className="era-header__pill-label">SELECT APARTMENT</span>
          </button>

          <button className="era-header__pill era-header__pill--outline era-header__pill--desktop" onClick={onOpenTour}>
            <span className="era-header__pill-label">VIRTUAL TOUR</span>
          </button>
        </div>

        {/* Center: Authentic ERA ligature SVG wordmark */}
        <div className="era-header__center">
          <a href="#hero" className="era-header__logo" aria-label="To the beginning">
            <svg width="88" height="30" viewBox="0 0 88 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* E with Art Deco connected crossbar */}
              <path
                d="M6 5H24V7.2H9.5V13.8H26.5V16H9.5V22.8H24V25H6V5Z"
                fill="currentColor"
              />
              {/* R sharing extended ligature bar */}
              <path
                d="M29 5H42.5C47.2 5 50.2 7.4 50.2 11.1C50.2 14.3 48.1 16.4 44.3 17L51.5 25H47.6L40.8 17.3H32.5V25H29V5ZM32.5 15.1H42C45.1 15.1 46.8 13.7 46.8 11.1C46.8 8.6 45.1 7.2 42 7.2H32.5V15.1Z"
                fill="currentColor"
              />
              {/* A */}
              <path
                d="M64.2 5H68.1L80.5 25H76.8L73.7 19.8H58.6L55.5 25H51.8L64.2 5ZM59.9 17.6H72.4L66.15 7.4L59.9 17.6Z"
                fill="currentColor"
              />
            </svg>
          </a>
        </div>

        {/* Right cluster: Favorites heart circle + REQUEST A CALL (solid gradient) + Concierge/Taxi circle (solid gradient) */}
        <div className="era-header__right">
          <button
            className="era-header__icon-circle era-header__icon-circle--outline"
            onClick={onOpenApartments}
            aria-label="Favorites"
          >
            <Heart size={15} strokeWidth={1.6} />
          </button>

          <button className="era-header__pill era-header__pill--primary" onClick={onRequestCall}>
            <span className="era-header__pill-label">REQUEST A CALL</span>
          </button>

          <button
            className="era-header__icon-circle era-header__icon-circle--primary"
            onClick={onRequestCall}
            aria-label="Order a taxi or transfer"
          >
            {/* Minimalist taxi / concierge checker icon matching era.estate */}
            <svg width="16" height="10" viewBox="0 0 18 10" fill="currentColor">
              <rect x="2" y="2" width="4" height="3" />
              <rect x="7" y="5" width="4" height="3" />
              <rect x="12" y="2" width="4" height="3" />
            </svg>
          </button>
        </div>
      </header>

      {/* Full-screen navigation drawer */}
      <div className={`era-nav-overlay ${menuOpen ? 'era-nav-overlay--open' : ''}`}>
        <div className="era-nav-overlay__backdrop" onClick={() => setMenuOpen(false)} />
        
        <div className="era-nav-overlay__panel">
          <div className="era-nav-overlay__header">
            <span className="era-nav-overlay__brand">ERA</span>
            <button className="era-nav-overlay__close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <X size={22} />
            </button>
          </div>

          <div className="era-nav-overlay__body">
            <ul className="era-nav-overlay__links">
              {navLinks.map((link, idx) => (
                <li key={idx} className="era-nav-overlay__item">
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="era-nav-overlay__link"
                  >
                    <span>{link.label}</span>
                    <ChevronRight size={16} className="era-nav-overlay__arrow" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="era-nav-overlay__meta">
              <div className="era-nav-overlay__meta-block">
                <h4>Tekta Group sales office</h4>
                <p>Svezhiy Veter Business Center<br />Derbenevskaya Street, 15B, 4th Floor</p>
                <p>Daily hours: 9 AM — 9 PM</p>
                <a href="tel:+74952608888" className="era-nav-overlay__phone">+7 (495) 260-88-88</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
