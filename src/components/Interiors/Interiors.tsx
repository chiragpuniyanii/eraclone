import React, { useEffect, useRef } from 'react';
import './Interiors.css';

const LOBBY_GALLERY = [
  { src: '/assets/renders/era_lobby_haast.jpg', alt: 'HAAST Lobby Panoramic Arches' },
  { src: '/assets/images/interior_lobby.jpg', alt: 'Art Deco Grand Enfilade' },
  { src: '/assets/images/interior_living.jpg', alt: 'Residence Living Gallery' },
  { src: '/assets/images/interior_bathroom.jpg', alt: 'Marble Bath Sanctuary' },
];

export const Interiors: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sectionRef.current?.classList.add('interiors--visible');
        }
      },
      { threshold: 0.06 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="interiors-section ui-light" id="interiors" ref={sectionRef}>
      <div className="interiors__container">
        {/* Giant INTERIORS title overlapped by floating marble/brass Art Deco sculpture */}
        <div className="interiors__hero-header">
          <h2 className="interiors__mega-title">INTERIORS</h2>
          <div className="interiors__deco-sculpture">
            <img
              src="/assets/renders/era_marble_sculpture.jpg"
              alt="Marble and Brass Art Deco Sculpture"
              className="interiors__deco-img"
            />
          </div>
        </div>

        {/* Two-column editorial statement */}
        <div className="interiors__lead-grid">
          <span className="interiors__eyebrow">GETTING TO THE HEART OF THE MATTER</span>
          <p className="interiors__lead-statement">
            THE TOWERING ARCHES, FRAMED BY PANORAMIC WINDOWS, PROVIDE A DRAMATIC BACKDROP TO THE OPULENT INTERIOR. LUXURIOUS CHANDELIERS CAST A WARM GLOW OVER LEATHER SEATING AND BRASS ELEVATOR PORTALS.
          </p>
        </div>

        {/* Grand Enfilade & HAAST Description */}
        <div className="interiors__enfilade-row">
          <div className="interiors__enfilade-spacer" />
          <div className="interiors__enfilade-copy">
            <p className="interiors__enfilade-heading">
              THE GRAND ENFILADE UNFOLDS INTO A SPACIOUS HALL, CONVERSATION AREAS, AND A MAIL ROOM.
            </p>
            <p className="interiors__haast-body">
              Stepping into the lobby, designed by HAAST, one is transported to an aristocratic mansion of the Art Deco era, where every detail reflects impeccable taste and a refined sense of beauty.
            </p>
          </div>
        </div>

        {/* Horizontal 4-image Lobby & Residence Gallery */}
        <div className="interiors__gallery-strip">
          {LOBBY_GALLERY.map((item, idx) => (
            <div key={idx} className="interiors__gallery-card">
              <img src={item.src} alt={item.alt} className="interiors__gallery-img" loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      {/* Rounded-arch full-width 5.9m Ceiling Showcase */}
      <div className="interiors__ceiling-showcase">
        <div className="interiors__ceiling-arch">
          <img
            src="/assets/renders/era_lobby_haast.jpg"
            alt="ERA 5.9m Panoramic Arched Lobby"
            className="interiors__ceiling-img"
          />
        </div>

        <div className="interiors__ceiling-metric">
          <span className="interiors__metric-label">CEILING HEIGHT, M</span>
          <span className="interiors__metric-number">5.9</span>
        </div>
      </div>
    </section>
  );
};
