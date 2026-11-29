import React, { useEffect, useRef } from 'react';
import './Introduction.css';

export const Introduction: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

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

  // Animated WebGL-inspired golden light trail rings swirling around the Art Deco tower
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let time = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    };
    resize();
    window.addEventListener('resize', resize);

    const drawRibbon = (
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      tilt: number,
      phaseOffset: number,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tilt);

      const segments = 90;
      for (let i = 0; i < segments; i++) {
        const t1 = (i / segments) * Math.PI * 1.45 + time + phaseOffset;
        const t2 = ((i + 1) / segments) * Math.PI * 1.45 + time + phaseOffset;
        const intensity = Math.sin((i / segments) * Math.PI);

        ctx.beginPath();
        ctx.moveTo(Math.cos(t1) * rx, Math.sin(t1) * ry);
        ctx.lineTo(Math.cos(t2) * rx, Math.sin(t2) * ry);
        ctx.strokeStyle = `rgba(246, 209, 152, ${alpha * intensity})`;
        ctx.lineWidth = (1.5 + intensity * 4.5) * window.devicePixelRatio;
        ctx.shadowColor = '#e8a878';
        ctx.shadowBlur = 16 * intensity;
        ctx.stroke();
      }
      ctx.restore();
    };

    const render = () => {
      time += 0.012;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      drawRibbon(w * 0.45, h * 0.34, w * 0.36, h * 0.11, -0.06, 0.2, 0.72);
      drawRibbon(w * 0.48, h * 0.46, w * 0.4, h * 0.13, 0.04, 1.4, 0.65);
      drawRibbon(w * 0.44, h * 0.23, w * 0.3, h * 0.08, -0.08, 2.7, 0.48);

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
      {/* Upper Showcase: Giant headline overlapping photorealistic tower + light trail canvas */}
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

      {/* Lower Manifesto: Symmetrical Art Deco botanical line motif + centered copper lead statement */}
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
