import React from 'react';
import { Video, ChevronUp } from 'lucide-react';
import './Footer.css';

export const Footer: React.FC<{ onRequestCall: () => void }> = ({ onRequestCall }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-section ui-dark" id="contacts">
      <div className="footer-container">
        {/* Top Row: Sales Office Left + Article 437 Disclaimer Right */}
        <div className="footer-top-row">
          <div className="footer-office-col">
            <span className="footer-label">TEKTA GROUP SALES OFFICE</span>
            <p className="footer-address">
              SVEZHIY VETER BUSINESS CENTER DERBENEVSKAYA STREET, 15B, 4TH FLOOR
            </p>
          </div>

          <div className="footer-legal-col">
            <p className="footer-legal-text">
              Any information provided on this website is for information purposes only and under no circumstances constitutes a public offer as defined by the provisions of Article 437 of the Civil Code. Finished objects may differ from the 3D visualisations presented. All materials presented are indicative and subject to any changes.
            </p>
          </div>
        </div>

        {/* Bottom Bar: Daily hours left + Copyright & Vide Infra credit center + Construction Progress pill & top btn right */}
        <div className="footer-bottom-row">
          <span className="footer-hours">DAILY HOURS: 9 AM — 9 PM</span>

          <div className="footer-credits">
            <span>© TEKTA GROUP</span>
            <span>WEBSITE BY VIDE INFRA</span>
          </div>

          <div className="footer-actions">
            <button type="button" className="footer-progress-pill" onClick={onRequestCall}>
              <Video size={14} />
              <span>CONSTRUCTION PROGRESS</span>
            </button>
            <button
              type="button"
              className="footer-top-circle"
              onClick={scrollToTop}
              aria-label="Scroll to top"
            >
              <ChevronUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
