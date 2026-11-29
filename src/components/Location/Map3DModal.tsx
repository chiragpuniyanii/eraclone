import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { X, MapPin, Building2, Compass } from 'lucide-react';
import { Location3DScene } from '../../scenes/Location3DScene';
import { DetailedArtDecoTower } from '../../scenes/DetailedArtDecoTower';
import { RiverPlane, AtmosphericDust } from '../../scenes/ArchitecturalHeroScene';
import { LOCATION_POINTS } from '../../data/projectData';
import './Map3DModal.css';

export const Map3DModal: React.FC<{
  isOpen: boolean;
  initialMode?: 'map' | 'tour';
  onClose: () => void;
  onSelectApartments: () => void;
}> = ({ isOpen, initialMode = 'map', onClose, onSelectApartments }) => {
  const [mode, setMode] = useState<'map' | 'tour'>(initialMode);
  const [selectedPoint, setSelectedPoint] = useState(LOCATION_POINTS[0]);

  React.useEffect(() => {
    setMode(initialMode);
  }, [initialMode, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="map3d-modal" role="dialog" aria-modal="true" aria-label="Interactive ERA 3D Map">
      <div className="map3d-modal__backdrop" onClick={onClose} />

      <div className="map3d-modal__shell">
        {/* Top Bar */}
        <div className="map3d-modal__topbar">
          <div className="map3d-modal__tabs">
            <button
              type="button"
              className={`map3d-modal__tab ${mode === 'map' ? 'active' : ''}`}
              onClick={() => setMode('map')}
            >
              <MapPin size={14} />
              <span>3D URBAN MAP</span>
            </button>
            <button
              type="button"
              className={`map3d-modal__tab ${mode === 'tour' ? 'active' : ''}`}
              onClick={() => setMode('tour')}
            >
              <Building2 size={14} />
              <span>3D TOWERS ENSEMBLE</span>
            </button>
          </div>

          <button type="button" className="map3d-modal__close" onClick={onClose} aria-label="Close 3D Map">
            <X size={20} />
          </button>
        </div>

        {/* Main 3D WebGL Canvas + Sidebar */}
        <div className="map3d-modal__body">
          <div className="map3d-modal__canvas">
            <Canvas
              key={mode}
              shadows
              camera={{
                position: mode === 'map' ? [0, 22, 28] : [0, 12, 34],
                fov: mode === 'map' ? 45 : 44,
              }}
              gl={{ antialias: true, alpha: true }}
            >
              <ambientLight intensity={0.68} />
              <hemisphereLight args={['#a9c4e6', '#241812', 0.85]} />
              <directionalLight position={[22, 32, 22]} intensity={2.4} color="#ffd0b4" />
              <directionalLight position={[-20, 20, -20]} intensity={1.4} color="#7ea8d8" />

              {mode === 'map' ? (
                <>
                  <Suspense fallback={null}>
                    <Location3DScene
                      onSelectPoint={(pt) => setSelectedPoint(pt)}
                      selectedPointId={selectedPoint.id}
                    />
                  </Suspense>
                  <OrbitControls
                    enableZoom
                    maxDistance={48}
                    minDistance={12}
                    maxPolarAngle={Math.PI / 2 - 0.08}
                    minPolarAngle={Math.PI / 7}
                  />
                </>
              ) : (
                <>
                  <Suspense fallback={null}>
                    <DetailedArtDecoTower position={[0, 0, 0]} height={22} width={5.2} tiers={6} baseColor="#dcd2c8" glowIntensity={1.3} />
                    <DetailedArtDecoTower position={[-8, 0, -4]} height={17} width={4.2} tiers={5} rotationY={-0.15} baseColor="#d0c5ba" glowIntensity={1.0} />
                    <DetailedArtDecoTower position={[8, 0, -3]} height={18} width={4.0} tiers={5} rotationY={0.18} baseColor="#d0c5ba" glowIntensity={1.1} />
                    <DetailedArtDecoTower position={[-5, 0, 8]} height={11} width={3.6} tiers={4} rotationY={0.08} baseColor="#c9beb2" glowIntensity={0.9} />
                    <DetailedArtDecoTower position={[5.5, 0, 7]} height={12} width={3.8} tiers={4} rotationY={-0.08} baseColor="#c9beb2" glowIntensity={0.9} />
                    <DetailedArtDecoTower position={[2, 0, -14]} height={26} width={4.8} tiers={7} rotationY={0.25} baseColor="#e0d6cc" glowIntensity={1.4} />
                    <RiverPlane />
                    <AtmosphericDust count={250} />
                  </Suspense>
                  <OrbitControls
                    enableZoom
                    autoRotate
                    autoRotateSpeed={0.65}
                    maxDistance={50}
                    minDistance={14}
                    maxPolarAngle={Math.PI / 2 - 0.06}
                  />
                </>
              )}
            </Canvas>

            <div className="map3d-modal__hint">
              <Compass size={14} />
              <span>Drag to rotate 360° • Scroll to zoom • Click markers to inspect</span>
            </div>
          </div>

          <aside className="map3d-modal__sidebar">
            <span className="map3d-modal__eyebrow">DERBENEVSKAYA EMBANKMENT</span>
            <h3 className="map3d-modal__title">
              {mode === 'map' ? 'ERA QUARTER & VICINITY' : 'SIX ART DECO TOWERS'}
            </h3>
            <p className="map3d-modal__desc">
              {mode === 'map'
                ? 'Explore the strategic riverfront location in Danilovsky district, walking proximity to metro stations, cultural venues, and parks.'
                : 'Inspect the stepped Art Deco ensemble with vertical copper fins, limestone cladding, and three-story arched portals.'}
            </p>

            <div className="map3d-modal__points">
              {LOCATION_POINTS.map((pt) => (
                <button
                  key={pt.id}
                  type="button"
                  className={`map3d-modal__point ${selectedPoint.id === pt.id ? 'active' : ''}`}
                  onClick={() => {
                    setMode('map');
                    setSelectedPoint(pt);
                  }}
                >
                  <strong>{pt.name}</strong>
                  <span>{pt.desc}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="btn-luxury map3d-modal__cta"
              onClick={() => {
                onClose();
                onSelectApartments();
              }}
            >
              SELECT APARTMENT
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
};
