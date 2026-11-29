import React, { useEffect, useRef } from 'react';
import './Amenities.css';

export const Amenities: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sectionRef.current?.classList.add('amenities--visible');
        }
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Luminous golden sweeping light ribbon (matching era.estate #touch canvas)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let phase = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      phase += 0.012;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (let s = 0; s < 5; s++) {
        ctx.beginPath();
        const steps = 70;
        for (let i = 0; i <= steps; i++) {
          const p = i / steps;
          const x = w * (0.12 + p * 0.44);
          const curve = Math.sin(p * Math.PI * 0.85 + phase * 0.6 + s * 0.2) * (h * 0.08);
          const y = h * (0.78 - Math.pow(p, 0.72) * 0.56) + curve + s * 4;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const grad = ctx.createLinearGradient(w * 0.12, h * 0.78, w * 0.56, h * 0.22);
        grad.addColorStop(0, 'rgba(246, 209, 152, 0)');
        grad.addColorStop(0.55, s === 2 ? 'rgba(255, 224, 178, 0.9)' : 'rgba(220, 165, 118, 0.48)');
        grad.addColorStop(1, 'rgba(246, 209, 152, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = (s === 2 ? 4 : 1.8) * window.devicePixelRatio;
        ctx.shadowColor = '#f4bd84';
        ctx.shadowBlur = 22;
        ctx.stroke();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="amenities-section" id="touch" ref={sectionRef}>
      <div className="amenities__container">
        {/* Giant Copper Display Headline */}
        <h2 className="amenities__mega-title">
          <span className="amenities__row amenities__row--top">A TOUCH OF</span>
          <span className="amenities__row">SOPHISTICATION</span>
        </h2>

        {/* Mid-stage: Left copy + Animated golden light ribbon */}
        <div className="amenities__stage">
          <p className="amenities__lead-left">
            ERA exudes timeless beauty. Each architectural detail is a meticulously crafted note in a harmonious symphony of Art Deco.
          </p>
          <canvas ref={canvasRef} className="amenities__light-canvas" aria-hidden="true" />
        </div>

        {/* Lower Split: Circular Rose-Gold AMENITIES CTA + Garden Story */}
        <div className="amenities__garden-intro">
          <div className="amenities__cta-wrap">
            <a href="#interiors" className="amenities__circle-cta">
              AMENITIES
            </a>
          </div>
          <p className="amenities__garden-copy">
            EACH TREE IN THE COURTYARD&apos;S ENGLISH GARDEN BRINGS A TOUCH OF RURAL TRANQUILITY TO THE URBAN LANDSCAPE. EVERY VIEW FROM THE WINDOWS IS A WORK OF ART IN ITS OWN RIGHT.
          </p>
        </div>
      </div>

      {/* Full-bleed Aerial Courtyard Garden Labyrinth */}
      <div className="amenities__labyrinth-wrap">
        <img
          src="/assets/renders/era_garden_courtyard.jpg"
          alt="ERA Private Courtyard English Garden Labyrinth"
          className="amenities__labyrinth-img"
        />
        <div className="amenities__labyrinth-fade" />
      </div>
    </section>
  );
};
