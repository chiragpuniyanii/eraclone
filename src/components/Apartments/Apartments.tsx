import React, { useState } from 'react';
import { APARTMENTS_DATA, Apartment } from '../../data/projectData';
import { Check, ArrowUpRight, ChevronRight } from 'lucide-react';
import './Apartments.css';

export const Apartments: React.FC<{
  onRequestSpecificApartment: (apt: Apartment) => void;
  onOpenVisualMap?: () => void;
}> = ({ onRequestSpecificApartment, onOpenVisualMap }) => {
  const [selectedRooms, setSelectedRooms] = useState<number | 'all'>('all');
  const [selectedTower, setSelectedTower] = useState<string>('all');
  const [showCatalog, setShowCatalog] = useState(true);

  const filtered = APARTMENTS_DATA.filter((apt) => {
    if (selectedRooms !== 'all' && apt.rooms !== selectedRooms) return false;
    if (selectedTower !== 'all' && !apt.building.includes(selectedTower)) return false;
    return true;
  });

  const scrollToCatalog = () => {
    setShowCatalog(true);
    setTimeout(() => {
      document.getElementById('apartments-catalog')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <section className="apartments-section ui-dark" id="plans">
      {/* Upper Selector Stage Matching Screenshot step_25_shot_9 */}
      <div className="apartments-hero-stage">
        <div
          className="apartments-hero-backdrop"
          style={{ backgroundImage: `url('/assets/renders/era_lobby_haast.jpg')` }}
        />
        <div className="apartments-hero-overlay" />

        <div className="apartments-hero-inner">
          <h2 className="apartments-mega-title">APARTMENTS</h2>

          {/* Split Two-Column Selector Box */}
          <div className="apartments-selector-card">
            {/* Left Tile: Select by Criteria */}
            <button type="button" className="selector-tile selector-tile--left" onClick={scrollToCatalog}>
              <svg className="selector-botanical-svg" viewBox="0 0 422 420" fill="none" aria-hidden="true">
                <line x1="211" y1="40" x2="211" y2="420" stroke="rgba(207,143,125,0.22)" strokeWidth="1" />
                <path d="M211 260 C211 160 310 90 420 20" stroke="rgba(207,143,125,0.22)" strokeWidth="1" />
                <path d="M211 260 C211 160 112 90 2 20" stroke="rgba(207,143,125,0.22)" strokeWidth="1" />
                <path d="M211 400 C211 290 320 210 420 150" stroke="rgba(207,143,125,0.22)" strokeWidth="1" />
                <path d="M211 400 C211 290 102 210 2 150" stroke="rgba(207,143,125,0.22)" strokeWidth="1" />
              </svg>
              <span className="selector-tile-label">SELECT BY CRITERIA</span>
              <span className="selector-circle-arrow">
                <ChevronRight size={16} />
              </span>
            </button>

            {/* Right Tile: Visual Selection with ERA Towers Cutout */}
            <button
              type="button"
              className="selector-tile selector-tile--right"
              onClick={() => {
                if (onOpenVisualMap) onOpenVisualMap();
                else document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span className="selector-tile-label">VISUAL SELECTION</span>
              <span className="selector-circle-arrow">
                <ChevronRight size={16} />
              </span>
              <div className="selector-buildings-wrap">
                <img
                  src="/assets/renders/era_towers_cluster.jpg"
                  alt="ERA Visual Selection Towers"
                  className="selector-buildings-img"
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Filterable Inventory Catalog */}
      {showCatalog && (
        <div className="apartments-container" id="apartments-catalog">
          <div className="filter-bar">
            <div className="filter-group">
              <span className="filter-label">BEDROOMS:</span>
              <div className="filter-buttons">
                <button
                  className={`filter-btn ${selectedRooms === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedRooms('all')}
                >
                  ALL
                </button>
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    className={`filter-btn ${selectedRooms === num ? 'active' : ''}`}
                    onClick={() => setSelectedRooms(num)}
                  >
                    {num} BED
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <span className="filter-label">TOWER:</span>
              <div className="filter-buttons">
                <button
                  className={`filter-btn ${selectedTower === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedTower('all')}
                >
                  ALL TOWERS
                </button>
                {['Dawn', 'Zenith', 'Meridian'].map((tower) => (
                  <button
                    key={tower}
                    className={`filter-btn ${selectedTower === tower ? 'active' : ''}`}
                    onClick={() => setSelectedTower(tower)}
                  >
                    {tower.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="apartments-grid">
            {filtered.map((apt) => (
              <div key={apt.id} className="apartment-card">
                <div className="apt-img-wrap">
                  <img src={apt.image} alt={apt.id} className="apt-img" loading="lazy" />
                  <span className={`apt-status-tag ${apt.status}`}>{apt.status.toUpperCase()}</span>
                  <span className="apt-id-tag">{apt.id}</span>
                </div>

                <div className="apt-details">
                  <div className="apt-header-row">
                    <h3 className="apt-building">{apt.building}</h3>
                    <span className="apt-area">{apt.area} m²</span>
                  </div>
                  <span className="apt-section-name">{apt.section} • Floor {apt.floor}</span>

                  <ul className="apt-features">
                    {apt.features.map((feat, i) => (
                      <li key={i}>
                        <Check size={12} color="#CF8F7D" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="apt-footer">
                    <div className="apt-price-wrap">
                      <span className="price-lbl">STARTING FROM</span>
                      <span className="price-val">{apt.price}</span>
                    </div>

                    <button
                      className="apt-action-btn"
                      onClick={() => onRequestSpecificApartment(apt)}
                    >
                      <span>INQUIRE</span>
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
