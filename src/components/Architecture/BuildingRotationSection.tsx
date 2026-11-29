import React, { useRef, Suspense, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { DetailedArtDecoTower } from '../../scenes/CinematicFlightScene';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { RotateCw } from 'lucide-react';
import './BuildingRotationSection.css';

// Full ERA architectural complex rotating a full 360° directly with scroll progress
const RotatingTowerRig: React.FC<{ progress: number }> = ({ progress }) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const ringMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#e8b38c',
        transparent: true,
        opacity: 0.42,
      }),
    []
  );

  useFrame((state) => {
    if (groupRef.current) {
      // Smoothly map scroll progress (0 -> 1) across a full 360-degree turn (0 -> 2*PI)
      const targetRotation = progress * Math.PI * 2;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotation, 0.14);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.25;
    }
  });

  return (
    <group ref={groupRef} position={[0, -10.5, 0]}>
      {/* Central Stepped Master Tower */}
      <DetailedArtDecoTower
        position={[0, 0, 0]}
        height={21}
        width={4.8}
        tiers={6}
        baseColor="#dcd2c8"
        glowIntensity={1.35}
      />

      {/* Flanking Stepped Pavilion Wings forming the full ERA complex */}
      <DetailedArtDecoTower
        position={[-4.6, 0, 1.3]}
        height={13.5}
        width={3.2}
        tiers={4}
        rotationY={0.14}
        baseColor="#d0c5ba"
        glowIntensity={1.1}
      />
      <DetailedArtDecoTower
        position={[4.6, 0, -1.3]}
        height={14.8}
        width={3.3}
        tiers={4}
        rotationY={-0.14}
        baseColor="#d0c5ba"
        glowIntensity={1.1}
      />
      <DetailedArtDecoTower
        position={[-2.2, 0, -4.4]}
        height={16.5}
        width={3.4}
        tiers={5}
        rotationY={0.08}
        baseColor="#cfc4b8"
        glowIntensity={1.15}
      />

      {/* Subtle Golden Orbital Halo encircling the tower crown */}
      <mesh ref={ringRef} position={[0, 16.5, 0]} rotation={[Math.PI / 2 - 0.14, 0.08, 0]} material={ringMaterial}>
        <torusGeometry args={[6.4, 0.035, 12, 96]} />
      </mesh>

      {/* Reflective Granite Ground Plinth */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[12, 64]} />
        <meshStandardMaterial color="#031024" roughness={0.22} metalness={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[11.85, 12, 64]} />
        <meshBasicMaterial color="#cf8f7d" transparent opacity={0.45} />
      </mesh>
    </group>
  );
};

export const BuildingRotationSection: React.FC = () => {
  const { rotationProgress } = useScrollProgress();
  const angleDegrees = Math.round(rotationProgress * 360) % 360;

  return (
    <section className="cinematic-rotation-container" id="cinematic-rotation-section">
      <div className="rotation-sticky-wrapper">
        {/* Centered Full-Frame 3D WebGL Canvas */}
        <div className="rotation-canvas-area">
          <Canvas gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}>
            <PerspectiveCamera makeDefault position={[0, 2.2, 34]} fov={43} />
            <ambientLight intensity={0.72} />
            <hemisphereLight args={['#a9c4e6', '#241812', 0.85]} />
            <directionalLight position={[22, 30, 26]} intensity={2.6} color="#ffd0b4" />
            <directionalLight position={[-24, 18, -20]} intensity={1.6} color="#7ea8d8" />
            <pointLight position={[0, 16, 12]} intensity={2.0} color="#e2a694" distance={40} />

            <Suspense fallback={null}>
              <RotatingTowerRig progress={rotationProgress} />
            </Suspense>
          </Canvas>
        </div>

        {/* Unobtrusive Minimalist Luxury Corner Framing (Zero occlusion over center building) */}
        <div className="rotation-overlay-ui">
          <div className="rotation-corner-top">
            <span className="rotation-eyebrow">360° ARCHITECTURAL OBSERVATION</span>
            <h2 className="rotation-heading">
              SCULPTURAL <br />
              <span className="accent-text">MONUMENTALITY</span>
            </h2>
          </div>

          <div className="rotation-corner-bottom">
            <div className="rotation-dial-pill">
              <RotateCw size={15} className="dial-icon" />
              <span className="dial-value">{angleDegrees}°</span>
              <span className="dial-label">SCROLL TO ROTATE</span>
            </div>
            <div className="rotation-progress-bar">
              <div className="rotation-progress-fill" style={{ width: `${Math.round(rotationProgress * 100)}%` }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
