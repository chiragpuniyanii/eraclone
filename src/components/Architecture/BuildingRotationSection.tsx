import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { DetailedArtDecoTower } from '../../scenes/CinematicFlightScene';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { RotateCw, Compass, Shield } from 'lucide-react';
import './BuildingRotationSection.css';

// 3D Scene containing the monumental ERA Tower rotating directly according to user scroll
const RotatingTowerRig: React.FC<{ progress: number }> = ({ progress }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      // Map scroll progress (0 to 1) directly to a full 360-degree rotation (0 to 2*PI)
      // Smoothly interpolate rotation to ensure high tactile fluidity
      const targetRotation = progress * Math.PI * 2;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotation, 0.15);
    }
  });

  return (
    <group ref={groupRef} position={[0, -9.5, 0]}>
      {/* Central Stepped Master Tower */}
      <DetailedArtDecoTower
        position={[0, 0, 0]}
        height={22}
        width={5.2}
        tiers={6}
        baseColor="#dcd2c8"
        glowIntensity={1.4}
      />

      {/* Flanking Stepped Pavilion Wings */}
      <DetailedArtDecoTower
        position={[-4.5, 0, 1.2]}
        height={13}
        width={3.4}
        tiers={4}
        rotationY={0.1}
        baseColor="#cfc4b8"
        glowIntensity={1.1}
      />
      <DetailedArtDecoTower
        position={[4.5, 0, -1.2]}
        height={14}
        width={3.5}
        tiers={4}
        rotationY={-0.1}
        baseColor="#cfc4b8"
        glowIntensity={1.1}
      />

      {/* Reflective Dark Ground Pedestal */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[22, 64]} />
        <meshStandardMaterial color="#020914" roughness={0.1} metalness={0.9} />
      </mesh>
    </group>
  );
};

export const BuildingRotationSection: React.FC = () => {
  const { rotationProgress } = useScrollProgress();

  // Calculate rotation angle in degrees for the on-screen luxury HUD
  const angleDegrees = Math.round((rotationProgress * 360) % 360);

  return (
    <section className="cinematic-rotation-container" id="cinematic-rotation-section">
      <div className="rotation-sticky-wrapper">
        {/* 3D WebGL Canvas */}
        <div className="rotation-canvas-area">
          <Canvas gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}>
            <PerspectiveCamera makeDefault position={[0, 3, 29]} fov={44} />
            <ambientLight intensity={0.65} />
            <hemisphereLight args={['#a9c4e6', '#241812', 0.85]} />
            {/* Architectural key lighting */}
            <directionalLight position={[20, 30, 25]} intensity={2.5} color="#ffd0b4" />
            <directionalLight position={[-25, 20, -20]} intensity={1.6} color="#7ea8d8" />
            <pointLight position={[0, 16, 8]} intensity={2.0} color="#e2a694" distance={35} />

            <Suspense fallback={null}>
              <RotatingTowerRig progress={rotationProgress} />
            </Suspense>
          </Canvas>
        </div>

        {/* Minimalist Luxury Architectural Storytelling Overlay */}
        <div className="rotation-overlay-ui">
          <div className="rotation-top-badge">
            <span>360° ARCHITECTURAL SILHOUETTE</span>
          </div>

          <div className="rotation-info-card">
            <h2 className="rotation-heading">
              SCULPTURAL <br />
              <span className="editorial-italic accent-text">MONUMENTALITY</span>
            </h2>
            <p className="rotation-description">
              Rotate through the stepped facade of the ERA ensemble — Portuguese Jura limestone, vertical copper fins, and recessed illuminated loggias.
            </p>

            <div className="rotation-dial">
              <RotateCw size={18} className="dial-icon" />
              <div className="dial-metric">
                <span className="dial-value">{angleDegrees}°</span>
                <span className="dial-label">ROTATION</span>
              </div>
            </div>
          </div>

          <div className="rotation-bottom-specs">
            <div className="spec-item">
              <Compass size={14} color="#CF8F7D" />
              <span>DERBENEVSKAYA EMBANKMENT</span>
            </div>
            <div className="spec-item">
              <Shield size={14} color="#CF8F7D" />
              <span>GAFA BUREAU</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
