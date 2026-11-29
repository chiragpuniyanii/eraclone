import React, { useEffect, useRef } from 'react';
import './Introduction.css';

export const Introduction: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollOffsetRef = useRef(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sectionRef.current?.classList.add('intro--visible');
        }
      },
      { threshold: 0.01, rootMargin: '120px 0px' }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Track scroll position smoothly to drive ring rotation/tilt with scroll
  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      scrollOffsetRef.current = progress * Math.PI * 2.2;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Volumetric golden orbital light trails revolving cleanly around the tower crown
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
    };
    resize();
    window.addEventListener('resize', resize);

    const drawOrbitalRing = (
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      tilt: number,
      phaseOffset: number,
      dpr: number,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tilt);

      const angle = time + scrollOffsetRef.current + phaseOffset;
      const arcSpan = Math.PI * 1.45;
      const segments = 120;

      // Soft outer volumetric glow pass
      ctx.lineCap = 'butt';
      for (let i = 0; i < segments; i++) {
        const p = i / segments;
        const t1 = angle + p * arcSpan;
        const t2 = angle + ((i + 1.4) / segments) * arcSpan;
        const tailFade = Math.pow(Math.sin(p * Math.PI), 1.4);
        const frontDepth = 0.38 + 0.62 * Math.max(0, Math.sin(t1));

        ctx.beginPath();
        ctx.moveTo(Math.cos(t1) * rx, Math.sin(t1) * ry);
        ctx.lineTo(Math.cos(t2) * rx, Math.sin(t2) * ry);
        ctx.strokeStyle = `rgba(250, 210, 148, ${alpha * tailFade * frontDepth * 0.35})`;
        ctx.lineWidth = (2 + tailFade * 9) * dpr;
        ctx.stroke();
      }

      // Crisp luminous core filament
      for (let i = 0; i < segments; i++) {
        const p = i / segments;
        const t1 = angle + p * arcSpan;
        const t2 = angle + ((i + 1.4) / segments) * arcSpan;
        const tailFade = Math.pow(Math.sin(p * Math.PI), 1.7);
        const frontDepth = 0.35 + 0.65 * Math.max(0, Math.sin(t1));

        ctx.beginPath();
        ctx.moveTo(Math.cos(t1) * rx, Math.sin(t1) * ry);
        ctx.lineTo(Math.cos(t2) * rx, Math.sin(t2) * ry);
        ctx.strokeStyle = `rgba(255, 232, 188, ${alpha * tailFade * frontDepth * 0.72})`;
        ctx.lineWidth = (0.6 + tailFade * 2.0) * dpr;
        ctx.stroke();
      }

      ctx.restore();
    };

    const render = () => {
      time += 0.014;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Center orbits tightly on the tower's crown silhouette axis
      const towerCenterX = w * 0.505;
      drawOrbitalRing(towerCenterX, h * 0.32, w * 0.20, h * 0.062, -0.05, 0.2, dpr, 0.78);
      drawOrbitalRing(towerCenterX, h * 0.45, w * 0.23, h * 0.072, 0.04, 2.1, dpr, 0.85);
      drawOrbitalRing(towerCenterX, h * 0.57, w * 0.25, h * 0.08, -0.03, 4.0, dpr, 0.65);

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="intro-section" id="art-deco" ref={sectionRef}>
      {/* Upper Showcase: Giant headline overlapping photorealistic tower + orbiting golden light rings */}
      <div className="intro__stage">
        <div className="intro__visual">
          <img
            src="/assets/renders/era_art_deco_tower.jpg"
            alt="ERA — The new Art Deco era tower"
            className="intro__building-img"
          />
          <div className="intro__building-vignette" />
        </div>

        <canvas ref={canvasRef} className="intro__light-canvas" aria-hidden="true" />

        <h2 className="intro__heading">
          <span className="intro__heading-line">THE NEW</span>
          <span className="intro__heading-line">ART DECO</span>
          <span className="intro__heading-line">ERA</span>
        </h2>
      </div>

      {/* Lower Manifesto */}
      <div className="intro__manifesto">
        <svg className="intro__manifesto-svg" viewBox="0 0 801 900" fill="none" aria-hidden="true">
          <line x1="400.5" y1="0" x2="400.5" y2="900" stroke="rgba(207,143,125,0.22)" strokeWidth="1" />
          <path d="M400.5 280 C400.5 140 580 50 760 -40" stroke="rgba(207,143,125,0.22)" strokeWidth="1" />
          <path d="M400.5 280 C400.5 140 220 50 40 -40" stroke="rgba(207,143,125,0.22)" strokeWidth="1" />
          <path d="M400.5 640 C400.5 460 640 340 800 220" stroke="rgba(207,143,125,0.22)" strokeWidth="1" />
          <path d="M400.5 640 C400.5 460 160 340 0 220" stroke="rgba(207,143,125,0.22)" strokeWidth="1" />
        </svg>

        <p className="intro__lead">
          THE SEARCH FOR A NEW EXPRESSION OF THE TIMELESS STYLE LED TO THE BIRTH OF ERA.
          THE FIRST DISTRICT IN CITY TO EMBODY THE DEEP ESSENCE OF ART DECO.
          ART DE VIVRE IN A PLACE OF ART.
        </p>
      </div>
    </section>
  );
};
