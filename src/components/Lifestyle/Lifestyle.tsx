import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import './Lifestyle.css';

const JOY_SLIDES = [
  {
    id: 1,
    metric: '4',
    unit: 'MINUTES WALK',
    caption: 'TO JOG DOWN THE EMBANKMENT',
    image: '/assets/images/lifestyle_waterfront.jpg',
  },
  {
    id: 2,
    metric: '6',
    unit: 'MINUTES WALK',
    caption: 'TO ENJOY A CONCERT AT THE HOUSE OF MUSIC',
    image: '/assets/images/lifestyle_culture.jpg',
  },
  {
    id: 3,
    metric: '7',
    unit: 'MINUTES WALK',
    caption: 'TO TAKE A WALK IN A LANDSCAPE PARK',
    image: '/assets/images/lifestyle_park.jpg',
  },
  {
    id: 4,
    metric: '7',
    unit: 'MINUTES WALK',
    caption: 'GO SHOPPING AT THE PAVELETSKAYA PLAZA MALL',
    image: '/assets/images/lifestyle_shopping.jpg',
  },
  {
    id: 5,
    metric: '18',
    unit: 'MINUTES RIDE',
    caption: 'TO HAVE A GASTRONOMIC ADVENTURE AT A FOOD MARKET',
    image: '/assets/images/lifestyle_dining.jpg',
  },
];

export const Lifestyle: React.FC<{ onOpenMap3D?: () => void }> = ({ onOpenMap3D }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const ribbonCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sectionRef.current?.classList.add('lifestyle--visible');
        }
      },
      { threshold: 0.06 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Glowing golden curved light-stream canvas weaving through "THE JOY OF EVERY DAY LIFE"
  useEffect(() => {
    const canvas = ribbonCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let t = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      t += 0.014;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (let strand = 0; strand < 4; strand++) {
        ctx.beginPath();
        const steps = 80;
        for (let i = 0; i <= steps; i++) {
          const p = i / steps;
          const x = w * (0.22 + p * 0.45);
          const wave = Math.sin(p * Math.PI * 1.3 + t + strand * 0.35) * (h * 0.06);
          const y = h * (0.68 - p * 0.48) + wave + strand * 5;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const grad = ctx.createLinearGradient(w * 0.22, h * 0.7, w * 0.67, h * 0.2);
        grad.addColorStop(0, 'rgba(246, 209, 152, 0)');
        grad.addColorStop(0.5, strand === 1 ? 'rgba(255, 224, 178, 0.85)' : 'rgba(207, 143, 125, 0.5)');
        grad.addColorStop(1, 'rgba(246, 209, 152, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = (strand === 1 ? 3.5 : 1.5) * window.devicePixelRatio;
        ctx.shadowColor = '#f4bd84';
        ctx.shadowBlur = 18;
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

  const currentSlide = JOY_SLIDES[activeIdx];
  const handlePrev = () => setActiveIdx((p) => (p - 1 + JOY_SLIDES.length) % JOY_SLIDES.length);
  const handleNext = () => setActiveIdx((p) => (p + 1) % JOY_SLIDES.length);

  return (
    <section className="lifestyle-section" id="joy" ref={sectionRef}>
      <div className="lifestyle__container">
        {/* Mega Split Display Title with Flowing Golden Light Ribbon */}
        <div className="lifestyle__title-stage">
          <canvas ref={ribbonCanvasRef} className="lifestyle__ribbon-canvas" aria-hidden="true" />
          <h2 className="lifestyle__mega-title">
            <span className="joy-row joy-row--1">THE JOY</span>
            <span className="joy-row joy-row--2">
              <span>OF</span>
              <span>EVERY</span>
            </span>
            <span className="joy-row joy-row--3">DAY</span>
            <span className="joy-row joy-row--4">LIFE</span>
          </h2>
        </div>

        {/* Two-image Editorial Intro + Copy */}
        <div className="lifestyle__editorial-intro">
          <div className="lifestyle__intro-left">
            <img
              src="/assets/images/lifestyle_waterfront.jpg"
              alt="Derbenevskaya waterfront lifestyle"
              className="lifestyle__intro-img-lg"
            />
          </div>
          <div className="lifestyle__intro-right">
            <img
              src="/assets/images/lifestyle_park.jpg"
              alt="Family in landscaped park"
              className="lifestyle__intro-img-sm"
            />
            <p className="lifestyle__intro-copy">
              ERA brings eternal joy to the capital center. Here one can delve into the stories of historic buildings, like turning pages of a memoir. One can take his children to kindergartens and schools, that pave the way for a bright future. One can find solitude in picturesque parks or have fun with friends all night long.
            </p>
            <p className="lifestyle__intro-subcopy">
              The social and transport infrastructure is well developed. There are malls, shops, cafes, restaurants, clinics, many schools and kindergartens in the area.
            </p>
          </div>
        </div>

        {/* 5-Slide Interactive Walking-Time Carousel */}
        <div className="lifestyle__carousel">
          <div className="lifestyle__carousel-left">
            <div className="lifestyle__metric-wrap">
              <span className="lifestyle__metric-num">{currentSlide.metric}</span>
              <span className="lifestyle__metric-unit">{currentSlide.unit}</span>
            </div>
            <div className="lifestyle__carousel-rule" />
            <p className="lifestyle__carousel-caption">{currentSlide.caption}</p>

            <div className="lifestyle__carousel-controls">
              <span className="lifestyle__counter">{activeIdx + 1} / {JOY_SLIDES.length}</span>
              <div className="lifestyle__arrows">
                <button
                  type="button"
                  className="lifestyle__arrow-btn"
                  onClick={handlePrev}
                  aria-label="Previous slide"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  className="lifestyle__arrow-btn"
                  onClick={handleNext}
                  aria-label="Next slide"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          <div className="lifestyle__carousel-right">
            <div className="lifestyle__slide-frame">
              <img
                src={currentSlide.image}
                alt={currentSlide.caption}
                className="lifestyle__slide-img"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stylized Dark-Navy Moscow District Map (Matching Screenshot step_23_shot_14) */}
      <div className="lifestyle__map-showcase">
        <svg className="lifestyle__vector-map" viewBox="0 0 1440 720" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Urban street network lines */}
          <g stroke="rgba(207, 143, 125, 0.22)" strokeWidth="1">
            <path d="M0 160 L540 160 L820 260 L1440 210" />
            <path d="M220 0 L420 720" />
            <path d="M510 0 L520 720" />
            <path d="M620 0 L615 720" />
            <path d="M840 0 L910 720" />
            <path d="M180 510 L960 540 L1440 310" />
            <path d="M0 390 L690 120 L1440 420" />
          </g>
          {/* Moskva River curved path */}
          <path
            d="M520 720 C530 610 580 560 720 510 C820 470 790 360 740 290 C690 220 695 110 725 0"
            stroke="#1e3554"
            strokeWidth="38"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M520 720 C530 610 580 560 720 510 C820 470 790 360 740 290 C690 220 695 110 725 0"
            stroke="rgba(207, 143, 125, 0.35)"
            strokeWidth="1.5"
            fill="none"
          />
          {/* District labels */}
          <text x="530" y="190" fill="rgba(248,240,232,0.72)" fontSize="11" letterSpacing="1">SERPUKHOVSKAYA</text>
          <circle cx="530" cy="170" r="11" fill="#051936" stroke="#f8f0e8" strokeWidth="1.2" />
          <text x="526" y="174" fill="#f8f0e8" fontSize="10" fontWeight="600">M</text>

          <text x="615" y="162" fill="rgba(248,240,232,0.72)" fontSize="11" letterSpacing="1">PAVELETSKAYA</text>
          <circle cx="645" cy="142" r="11" fill="#051936" stroke="#f8f0e8" strokeWidth="1.2" />
          <text x="641" y="146" fill="#f8f0e8" fontSize="10" fontWeight="600">M</text>

          <text x="840" y="152" fill="rgba(248,240,232,0.72)" fontSize="11" letterSpacing="1">KRESTYANSKAYA ZASTAVA</text>
          <circle cx="885" cy="128" r="11" fill="#051936" stroke="#f8f0e8" strokeWidth="1.2" />
          <text x="881" y="132" fill="#f8f0e8" fontSize="10" fontWeight="600">M</text>

          <text x="720" y="340" transform="rotate(-82 720 340)" fill="rgba(248,240,232,0.55)" fontSize="10" letterSpacing="1.5">Derbenevskaya St.</text>
          <text x="590" y="485" fill="rgba(248,240,232,0.55)" fontSize="10" letterSpacing="1">Avtozavodskaya St.</text>

          {/* Central ERA Diamond Pin */}
          <path d="M720 218 C725 242 738 255 762 260 C738 265 725 278 720 302 C715 278 702 265 678 260 C702 255 715 242 720 218 Z" fill="#cf8f7d" />
          <text x="720" y="266" textAnchor="middle" fill="#f8f0e8" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="17" letterSpacing="2">ERA</text>
        </svg>

        <button
          type="button"
          className="lifestyle__map-pill"
          onClick={() => {
            if (onOpenMap3D) onOpenMap3D();
            else document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="lifestyle__map-pill-icon">
            <ChevronRight size={15} />
          </span>
          <span className="lifestyle__map-pill-text">3D MAP</span>
          <span className="lifestyle__map-pill-img-wrap">
            <img src="/assets/renders/era_towers_cluster.jpg" alt="ERA 3D Map" className="lifestyle__map-pill-img" />
          </span>
        </button>
      </div>
    </section>
  );
};
