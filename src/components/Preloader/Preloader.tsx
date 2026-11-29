import React, { useEffect, useState } from 'react';
import './Preloader.css';

export const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + Math.floor(Math.random() * 14 + 10));
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsFading(true), 180);
          setTimeout(() => onComplete(), 750);
          return 100;
        }
        return next;
      });
    }, 45);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className={`era-preloader ${isFading ? 'era-preloader--fade' : ''}`} aria-hidden={isFading}>
      <div className="era-preloader__glow" />

      {/* Botanical Art Deco line SVG background matching era.estate */}
      <svg className="era-preloader__pattern" viewBox="0 0 1440 720" fill="none">
        <line x1="720" y1="0" x2="720" y2="720" stroke="url(#preloadGrad)" strokeWidth="1" />
        <path d="M720 620 C720 430 920 310 1120 120" stroke="url(#preloadGrad)" strokeWidth="1" />
        <path d="M720 620 C720 430 520 310 320 120" stroke="url(#preloadGrad)" strokeWidth="1" />
        <path d="M720 460 C720 310 860 210 1020 40" stroke="url(#preloadGrad)" strokeWidth="0.9" />
        <path d="M720 460 C720 310 580 210 420 40" stroke="url(#preloadGrad)" strokeWidth="0.9" />
        <line x1="180" y1="360" x2="1260" y2="360" stroke="url(#preloadGrad)" strokeWidth="0.8" />
        <defs>
          <linearGradient id="preloadGrad" x1="720" y1="0" x2="720" y2="720" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#cf8f7d" stopOpacity="0.05" />
            <stop offset="50%" stopColor="#cf8f7d" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#cf8f7d" stopOpacity="0.05" />
          </linearGradient>
        </defs>
      </svg>

      <div className="era-preloader__center">
        <svg className="era-preloader__wordmark" width="128" height="44" viewBox="0 0 128 44" fill="none">
          <text
            x="64"
            y="34"
            textAnchor="middle"
            fill="#F8F0E8"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="40"
            letterSpacing="8"
          >
            ERA
          </text>
        </svg>
        <div className="era-preloader__track">
          <div className="era-preloader__fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="era-preloader__pct">{progress}%</span>
      </div>
    </div>
  );
};
