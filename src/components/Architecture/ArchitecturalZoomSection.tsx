import React from 'react';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { ZoomIn, Sparkles } from 'lucide-react';
import './ArchitecturalZoomSection.css';

/**
 * Scroll-driven Architectural Deep-Zoom + Monumental Art Deco Arch Portal Reveal
 * Matches the transition in era.estate (Screenshots step_23_shot_5 -> shot_6 -> shot_7):
 * Starts on copper-fin upper facade, zooms seamlessly into the ground-floor portal,
 * and opens a towering #f8f0e8 rounded arch revealing the 3-story Art Deco entrance.
 */
export const ArchitecturalZoomSection: React.FC = () => {
  const { zoomProgress } = useScrollProgress();

  // Compute expanding arch scale (0 -> 1.15) after initial facade zoom
  const facadeScale = 1 + Math.min(zoomProgress, 0.65) * 0.45;
  const archReveal = Math.max(0, Math.min(1, (zoomProgress - 0.18) / 0.72));
  const archWidthPct = 36 + archReveal * 94;
  const archHeightPct = 18 + archReveal * 112;

  let stageLabel = '01 / COPPER FIN SILHOUETTE';
  let detailDesc = 'Rhythmic burnished copper vertical fins tapering into pointed Art Deco crowns.';
  if (zoomProgress > 0.6) {
    stageLabel = '03 / MONUMENTAL ENTRANCE PORTAL';
    detailDesc = 'Three-story illuminated stone arches, lattice brass transoms, and fluted pilasters.';
  } else if (zoomProgress > 0.25) {
    stageLabel = '02 / THE ART DECO ARCHWAY';
    detailDesc = 'Descending from the stepped skyline into the cream-stone residential portico.';
  }

  return (
    <section className="cinematic-zoom-container" id="cinematic-zoom-section">
      <div className="zoom-sticky-wrapper">
        {/* Layer 1: Upper copper-fin facade scaling with scroll */}
        <div
          className="zoom-facade-layer"
          style={{ transform: `scale(${facadeScale})` }}
        >
          <img
            src="/assets/renders/era_facade_fins.jpg"
            alt="ERA Tower Copper Fins Facade"
            className="zoom-layer-img"
          />
          <div className="zoom-layer-vignette" />
        </div>

        {/* Layer 2: Expanding Cream (#f8f0e8) Arch Frame revealing Entrance Portal */}
        <div
          className="zoom-arch-shell"
          style={{
            width: `${archWidthPct}vw`,
            height: `${archHeightPct}vh`,
            opacity: archReveal > 0.02 ? 1 : 0,
          }}
        >
          <div className="zoom-arch-inner">
            <img
              src="/assets/renders/era_arch_portal.jpg"
              alt="ERA Three-Story Entrance Archway"
              className="zoom-portal-img"
              style={{
                transform: `scale(${1.12 - archReveal * 0.12})`,
              }}
            />
          </div>
        </div>

        {/* HUD Overlay */}
        <div className="zoom-hud-overlay">
          <div className="zoom-top-info">
            <span className="zoom-tag">
              <ZoomIn size={14} color="#CF8F7D" />
              <span>SCROLL-DRIVEN ARCHITECTURAL TRANSITION</span>
            </span>
            <span className="zoom-magnification">DEPTH: {Math.round(zoomProgress * 100)}%</span>
          </div>

          <div className="zoom-content-box" style={{ opacity: 1 - Math.max(0, (zoomProgress - 0.72) * 3.5) }}>
            <div className="zoom-stage-badge">
              <Sparkles size={14} color="#CF8F7D" />
              <span>{stageLabel}</span>
            </div>
            <h2 className="zoom-title">
              FROM CROWN <br />
              <span className="editorial-italic accent-text">TO PORTICO ARCH</span>
            </h2>
            <p className="zoom-desc">{detailDesc}</p>
          </div>

          <div className="zoom-bottom-bar">
            <div className="zoom-progress-track">
              <div className="zoom-progress-fill" style={{ width: `${Math.round(zoomProgress * 100)}%` }} />
            </div>
            <span className="zoom-progress-pct">{Math.round(zoomProgress * 100)}%</span>
          </div>
        </div>
      </div>
    </section>
  );
};
