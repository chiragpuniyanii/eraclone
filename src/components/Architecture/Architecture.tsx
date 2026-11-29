import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, X } from 'lucide-react';
import './Architecture.css';

gsap.registerPlugin(ScrollTrigger);

export const Architecture: React.FC<{ onOpenArchitecture3D?: () => void }> = ({ onOpenArchitecture3D }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const portalTriggerRef = useRef<HTMLDivElement>(null);
  const [archProgress, setArchProgress] = useState(0);
  const [interviewOpen, setInterviewOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sectionRef.current?.classList.add('arch--visible');
        }
      },
      { threshold: 0.02, rootMargin: '120px 0px' }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Scroll-driven upward building glide + true concentric expanding circle revealing the Entrance Portal
  useEffect(() => {
    const el = portalTriggerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => setArchProgress(self.progress),
      });
    }, el);

    return () => ctx.revert();
  }, []);

  // Building gently glides upward as you scroll
  const buildingTranslateY = 70 - archProgress * 220;

  // True circular iris reveal expanding cleanly from bottom-center into full #f8f0e8 transition:
  // Phase 1 (0 -> 0.22): Full monumental tower in view
  // Phase 2 (0.22 -> 0.94): Concentric cream circle rises & expands cleanly from 0 -> 210vmax,
  // revealing the arched portal inside before expanding the cream surface across all viewport corners.
  const circleReveal = Math.max(0, Math.min(1, (archProgress - 0.22) / 0.72));
  const outerDiameterVmax = 115 + circleReveal * 115;
  const outerTopVh = 104 - circleReveal * 165;
  const innerOffsetVh = 14 - circleReveal * 4;
  const innerDiameterVmax = 82 + circleReveal * 105;

  return (
    <section className="arch-section" id="architecture" ref={sectionRef}>
      {/* Part A: Deep Navy ARCHITECTURE Mega Title + Left Bureau Copy */}
      <div className="arch-part-a">
        <div className="arch__container">
          <h2 className="arch__mega-title">ARCHITECTURE</h2>

          <div className="arch__text-col">
            <p className="arch__description">
              A spirited addition to city&apos;s cityscape, the ERA towers are a perfect blend of classic Art Deco and contemporary architecture. Their stepped silhouette, illuminated arches, and rich materials — a combination of black granite and metallic accents — reflect the GAFA bureau&apos;s modern take on a classic style.
            </p>
          </div>
        </div>
      </div>

      {/* Scroll-Driven Upward Tower + True Concentric Cream Circle Portal Reveal */}
      <div className="arch-portal-track" ref={portalTriggerRef}>
        <div className="arch-portal-sticky">
          {/* Monumental Symmetrical Copper-Fin Tower gliding upward on scroll */}
          <div
            className="arch-portal-tower"
            style={{ transform: `translate3d(0, ${buildingTranslateY}px, 0) scale(${1 + archProgress * 0.08})` }}
          >
            <img
              src="/assets/renders/era_architecture_tower.jpg"
              alt="ERA Copper-Fin Facade Tower"
              className="arch-portal-tower-img"
            />
          </div>

          {/* Rising Cream (#f8f0e8) Dome Circle Frame with GSAP Scroll-Rotating Ornamental Ring */}
          {circleReveal > 0.005 && (
            <div
              className="arch-circle-outer"
              style={{
                width: `${outerDiameterVmax}vmax`,
                height: `${outerDiameterVmax}vmax`,
                top: `${outerTopVh}vh`,
                transform: `translateX(-50%) rotate(${circleReveal * 180}deg)`,
              }}
            >
              <svg className="arch-circle-compass" viewBox="0 0 100 100" fill="none" aria-hidden="true">
                <circle
                  cx="50"
                  cy="50"
                  r="48.5"
                  stroke="#cf8f7d"
                  strokeWidth="0.35"
                  strokeDasharray="1.8 1.4"
                  opacity="0.7"
                />
              </svg>
            </div>
          )}

          {/* Concentric Inner Circular Portal revealing the 3-story Entrance Archway */}
          {circleReveal > 0.03 && (
            <div
              className="arch-circle-inner"
              style={{
                width: `${innerDiameterVmax}vmax`,
                height: `${innerDiameterVmax}vmax`,
                top: `${outerTopVh + innerOffsetVh}vh`,
              }}
            >
              <img
                src="/assets/renders/era_arch_portal.jpg"
                alt="ERA Three-Story Entrance Archway"
                className="arch-circle-portal-img"
                style={{ transform: `scale(${1.1 - circleReveal * 0.1})` }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Part B: Light Cream (#f8f0e8) Editorial Transition — Seamless continuation from Circle Reveal */}
      <div className="arch-part-b ui-light">
        <svg className="arch__editorial-svg" viewBox="0 0 842 1151" fill="none" aria-hidden="true">
          <line x1="421" y1="0" x2="421" y2="1151" stroke="rgba(207,143,125,0.28)" strokeWidth="1" />
          <path d="M421 480 C421 260 620 120 842 0" stroke="rgba(207,143,125,0.28)" strokeWidth="1" />
          <path d="M421 480 C421 260 222 120 0 0" stroke="rgba(207,143,125,0.28)" strokeWidth="1" />
          <path d="M421 960 C421 720 620 560 842 420" stroke="rgba(207,143,125,0.28)" strokeWidth="1" />
          <path d="M421 960 C421 720 222 560 0 420" stroke="rgba(207,143,125,0.28)" strokeWidth="1" />
        </svg>

        <div className="arch__editorial-inner">
          <p className="arch__editorial-lead">
            ART DECO HAS CAPTIVATED ARTISTS, WRITERS, ARCHITECTS, AND DESIGNERS FOR OVER A CENTURY.
            ITS VIBRANT AESTHETIC PROMISES UNFORGETTABLE EXPERIENCES AND CONTINUES TO INSPIRE WITH ITS THEATRICAL FLAIR AND ELEGANCE.
          </p>

          <div className="arch__editorial-grid">
            <div className="arch__quote-col">
              <blockquote className="arch__quote-body">
                «THE FUNDAMENTAL IDEA BEHIND ERA IS THE TRADITION OF THE HIGH-RISE ARCHITECTURE OF THE LAST CENTURY, WHICH FORMS A UNIQUE, RECOGNISABLE SILHOUETTE OF THE WORLD&apos;S MAJOR CITIES».
              </blockquote>
              <div className="arch__quote-author">
                <span className="arch__author-name">GRIGORIOS GAVALIDIS</span>
                <span className="arch__author-role">FOUNDER OF GAFA BUREAU</span>
              </div>

              <div className="arch__interview-block">
                <span className="arch__interview-label">ARCHITECTS INTERVIEW</span>
                <button
                  type="button"
                  className="arch__interview-thumb"
                  onClick={() => setInterviewOpen(true)}
                  aria-label="Watch Architects Interview"
                >
                  <img
                    src="/assets/images/interior_lobby.jpg"
                    alt="GAFA Bureau Architects"
                    className="arch__interview-img"
                  />
                  <span className="arch__interview-play">
                    <Play size={18} fill="currentColor" />
                  </span>
                </button>
              </div>
            </div>

            <button
              type="button"
              className="arch__circle-cta"
              onClick={() => {
                if (onOpenArchitecture3D) onOpenArchitecture3D();
                else document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              ARCHITECTURE
            </button>

            <div className="arch__upward-col">
              <img
                src="/assets/renders/era_upward_tower.jpg"
                alt="Soaring Art Deco ERA Skyscraper"
                className="arch__upward-img"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Architects Interview Modal */}
      {interviewOpen && (
        <div className="arch-modal-overlay" role="dialog" aria-modal="true">
          <div className="arch-modal-backdrop" onClick={() => setInterviewOpen(false)} />
          <div className="arch-modal-box">
            <button
              type="button"
              className="arch-modal-close"
              onClick={() => setInterviewOpen(false)}
              aria-label="Close interview"
            >
              <X size={20} />
            </button>
            <span className="arch-modal-eyebrow">GAFA BUREAU — ARCHITECTURAL MONOGRAPH</span>
            <h3 className="arch-modal-title">Grigorios Gavalidis on ERA</h3>
            <p className="arch-modal-copy">
              &ldquo;When designing the ERA residential ensemble on Derbenevskaya Embankment, our goal was to translate the soaring verticality and geometric precision of 1930s Art Deco skyscrapers into a refined, contemporary architectural statement. Each stepped setback, burnished copper fin, and three-story arched portico establishes an unmistakable silhouette on the Moskva River.&rdquo;
            </p>
            <div className="arch-modal-specs">
              <div>
                <strong>6 TOWERS</strong>
                <span>Stepped setbacks up to 33 floors</span>
              </div>
              <div>
                <strong>COPPER FINS</strong>
                <span>Pointed architectural ribs &amp; warm uplighting</span>
              </div>
              <div>
                <strong>BLACK GRANITE</strong>
                <span>Monumental ground-floor colonnades</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
