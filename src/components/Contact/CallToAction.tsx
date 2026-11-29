import React from 'react';
import './CallToAction.css';

export const CallToAction: React.FC<{ onRequestCall: () => void }> = ({ onRequestCall }) => {
  return (
    <section className="section section--no-overflow new-era ui-dark ui-background cta-section">
      <div className="cta-bg-image" style={{ backgroundImage: `url('/assets/renders/era_art_deco_tower.jpg')` }} />
      <div className="cta-bg-overlay" />
      <div className="cta-container">
        <span className="cta-badge">A PLACE WHERE LIFE BECOMES ART</span>
        <h2 className="cta-title">
          A NEW ERA FOR THE CITY, A NEW CHAPTER IN YOUR LIFE.
        </h2>

        <div className="cta-buttons">
          <button type="button" className="cta-circle-btn" onClick={onRequestCall}>
            <span>REQUEST<br />A CALL</span>
          </button>
        </div>
      </div>
    </section>
  );
};
