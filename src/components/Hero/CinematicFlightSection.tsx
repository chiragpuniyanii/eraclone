import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { DetailedArtDecoTower, CameraSplineFlight, GlowingLightPath } from '../../scenes/CinematicFlightScene';
import { RiverPlane, AtmosphericDust } from '../../scenes/ArchitecturalHeroScene';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { Plane, Compass, Navigation } from 'lucide-react';
import './CinematicFlightSection.css';

export const CinematicFlightSection: React.FC = () => {
  const { flightProgress } = useScrollProgress();

  return (
    <section className="cinematic-flight-container" id="cinematic-flight-section">
      <div className="flight-sticky-wrapper">
        {/* 3D Flight Canvas */}
        <div className="flight-canvas-area">
          <Canvas gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}>
            <PerspectiveCamera makeDefault position={[0, 18, 38]} fov={45} />
            <ambientLight intensity={0.7} />
            <hemisphereLight args={['#a9c4e6', '#241812', 0.8]} />
            <directionalLight position={[20, 30, 20]} intensity={2.4} color="#ffd0b4" />
            <directionalLight position={[-20, 20, -20]} intensity={1.4} color="#7ea8d8" />

            <Suspense fallback={null}>
              {/* Dynamic Camera Spline Path interpolation driven by flightProgress */}
              <CameraSplineFlight progress={flightProgress} />

              {/* Six sculpted Art Deco towers composing the ERA Quarter */}
              <DetailedArtDecoTower position={[0, 0, 0]} height={22} width={5.2} tiers={6} baseColor="#dcd2c8" glowIntensity={1.3} />
              <DetailedArtDecoTower position={[-8, 0, -4]} height={17} width={4.2} tiers={5} rotationY={-0.15} baseColor="#d0c5ba" glowIntensity={1.0} />
              <DetailedArtDecoTower position={[8, 0, -3]} height={18} width={4.0} tiers={5} rotationY={0.18} baseColor="#d0c5ba" glowIntensity={1.1} />
              <DetailedArtDecoTower position={[-5, 0, 8]} height={11} width={3.6} tiers={4} rotationY={0.08} baseColor="#c9beb2" glowIntensity={0.9} />
              <DetailedArtDecoTower position={[5.5, 0, 7]} height={12} width={3.8} tiers={4} rotationY={-0.08} baseColor="#c9beb2" glowIntensity={0.9} />
              <DetailedArtDecoTower position={[2, 0, -14]} height={26} width={4.8} tiers={7} rotationY={0.25} baseColor="#e0d6cc" glowIntensity={1.4} />

              {/* Glowing "Road to Home" Light Path */}
              <GlowingLightPath progress={flightProgress} />

              {/* River reflection and atmospheric particles */}
              <RiverPlane />
              <AtmosphericDust count={350} />
            </Suspense>
          </Canvas>
        </div>

        {/* Cinematic HUD Overlays */}
        <div className="flight-hud-overlay">
          <div className="flight-header-row">
            <span className="flight-badge">
              <Plane size={14} color="#CF8F7D" />
              <span>IMMERSIVE ARCHITECTURAL CAMERA JOURNEY</span>
            </span>
            <span className="flight-altimeter">
              ALT: {Math.round((1 - flightProgress) * 320 + 25)}M • SPEED: SCROLL-SYNCHRONIZED
            </span>
          </div>

          <div className="flight-info-card">
            <h2 className="flight-title">
              APPROACH TO <br />
              <span className="editorial-italic accent-text">THE QUARTER</span>
            </h2>
            <p className="flight-desc">
              Experience the spatial majesty as the camera glides through the stepped skyline, descends along the Derbenevskaya river promenade, and arrives at the private park sanctuary.
            </p>
          </div>

          <div className="flight-footer-metrics">
            <div className="metric-box">
              <Compass size={14} color="#CF8F7D" />
              <span>LATITUDE: 55°43' N • LONGITUDE: 37°39' E</span>
            </div>
            <div className="metric-box">
              <Navigation size={14} color="#CF8F7D" />
              <span>MOSKVA RIVER FRONTAGE: 200 METERS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
