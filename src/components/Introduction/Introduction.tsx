import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Introduction.css';

gsap.registerPlugin(ScrollTrigger);

export const Introduction: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollAngleRef = useRef(0);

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

  // GSAP ScrollTrigger driving BOTH tower 3D turn/parallax AND circular orbital light rotation on scroll
  useEffect(() => {
    const section = sectionRef.current;
    const visual = visualRef.current;
    if (!section || !visual) return;

    const scrollObj = { progress: 0 };
    const ctx = gsap.context(() => {
      gsap.to(scrollObj, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.4,
          onUpdate: (self) => {
            scrollAngleRef.current = self.progress * Math.PI * 4;
          },
        },
      });

      gsap.fromTo(
        visual,
        { rotateY: -14, y: 60, scale: 0.96 },
        {
          rotateY: 14,
          y: -50,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  // Volumetric golden orbital light trails revolving synchronously with GSAP ScrollTrigger
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let ambientTime = 0;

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
      direction: number,
      dpr: number,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tilt);

      const angle = (ambientTime + scrollAngleRef.current) * direction + phaseOffset;
      const arcSpan = Math.PI * 1.45;
      const segments = 120;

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
        ctx.strokeStyle = `rgba(250, 210, 148, ${alpha * tailFade * frontDepth * 0.42})`;
        ctx.lineWidth = (2 + tailFade * 9) * dpr;
        ctx.stroke();
      }

      for (let i = 0; i < segments; i++) {
        const p = i / segments;
        const t1 = angle + p * arcSpan;
        const t2 = angle + ((i + 1.4) / segments) * arcSpan;
        const tailFade = Math.pow(Math.sin(p * Math.PI), 1.7);
        const frontDepth = 0.35 + 0.65 * Math.max(0, Math.sin(t1));

        ctx.beginPath();
        ctx.moveTo(Math.cos(t1) * rx, Math.sin(t1) * ry);
        ctx.lineTo(Math.cos(t2) * rx, Math.sin(t2) * ry);
        ctx.strokeStyle = `rgba(255, 232, 188, ${alpha * tailFade * frontDepth * 0.85})`;
        ctx.lineWidth = (0.7 + tailFade * 2.2) * dpr;
        ctx.stroke();
      }

      ctx.restore();
    };

    const render = () => {
      ambientTime += 0.008;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const towerCenterX = w * 0.505;
      drawOrbitalRing(towerCenterX, h * 0.32, w * 0.21, h * 0.065, -0.05, 0.2, 1, dpr, 0.85);
      drawOrbitalRing(towerCenterX, h * 0.45, w * 0.24, h * 0.075, 0.04, 2.1, -1, dpr, 0.92);
      drawOrbitalRing(towerCenterX, h * 0.57, w * 0.26, h * 0.082, -0.03, 4.0, 1, dpr, 0.72);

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
      <div className="intro__stage">
        <div className="intro__visual" ref={visualRef}>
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
