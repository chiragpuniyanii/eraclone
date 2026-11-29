import React, { useRef, useEffect, Suspense, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DetailedArtDecoTower } from '../../scenes/CinematicFlightScene';
import { RotateCw } from 'lucide-react';
import './BuildingRotationSection.css';

gsap.registerPlugin(ScrollTrigger);

// Full ERA architectural complex + luminous orbital circles rotating together synchronously via GSAP ScrollTrigger
const RotatingTowerRig: React.FC<{ progressRef: React.MutableRefObject<number> }> = ({ progressRef }) => {
  const buildingGroupRef = useRef<THREE.Group>(null);
  const outerCircleRef = useRef<THREE.Group>(null);
  const upperCircleRef = useRef<THREE.Group>(null);

  const brightGoldMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#f2c193',
        transparent: true,
        opacity: 0.78,
      }),
    []
  );

  const softCopperMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#cf8f7d',
        transparent: true,
        opacity: 0.55,
      }),
    []
  );

  const beaconMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#ffe8cc',
      }),
    []
  );

  useFrame(() => {
    const p = progressRef.current;

    if (buildingGroupRef.current) {
      // Full 360-degree rotation (0 -> 2*PI) driven directly by GSAP ScrollTrigger progress
      const targetY = p * Math.PI * 2;
      buildingGroupRef.current.rotation.y = THREE.MathUtils.lerp(buildingGroupRef.current.rotation.y, targetY, 0.22);
    }

    if (outerCircleRef.current) {
      // Lower & mid orbital circle + beacon spins opposite & faster (0 -> -4*PI) on scroll
      const targetRingZ = -p * Math.PI * 4;
      outerCircleRef.current.rotation.z = THREE.MathUtils.lerp(outerCircleRef.current.rotation.z, targetRingZ, 0.24);
    }

    if (upperCircleRef.current) {
      // Upper crown orbital circle spins +3*PI around crown on scroll
      const targetCrownZ = p * Math.PI * 3;
      upperCircleRef.current.rotation.z = THREE.MathUtils.lerp(upperCircleRef.current.rotation.z, targetCrownZ, 0.24);
    }
  });

  return (
    <group position={[0, -10.5, 0]}>
      {/* Scroll-Rotating Building Complex */}
      <group ref={buildingGroupRef}>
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

        {/* Reflective Granite Ground Plinth rotating with towers */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <circleGeometry args={[12, 64]} />
          <meshStandardMaterial color="#031024" roughness={0.22} metalness={0.85} />
        </mesh>
      </group>

      {/* Scroll-Rotating Golden Orbital Circle Rings around the Building */}
      <group position={[0, 12.2, 0]} rotation={[Math.PI / 2 - 0.18, 0.08, 0]}>
        <group ref={outerCircleRef}>
          <mesh material={softCopperMat}>
            <torusGeometry args={[8.6, 0.055, 16, 128]} />
          </mesh>
          <mesh position={[8.6, 0, 0]} material={beaconMat}>
            <sphereGeometry args={[0.18, 16, 16]} />
          </mesh>
          <mesh position={[-8.6, 0, 0]} material={beaconMat}>
            <sphereGeometry args={[0.14, 16, 16]} />
          </mesh>
        </group>
      </group>

      <group position={[0, 17.6, 0]} rotation={[Math.PI / 2 + 0.14, -0.06, 0]}>
        <group ref={upperCircleRef}>
          <mesh material={brightGoldMat}>
            <torusGeometry args={[5.8, 0.05, 16, 128]} />
          </mesh>
          <mesh position={[0, 5.8, 0]} material={beaconMat}>
            <sphereGeometry args={[0.16, 16, 16]} />
          </mesh>
          <mesh position={[0, -5.8, 0]} material={beaconMat}>
            <sphereGeometry args={[0.14, 16, 16]} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

export const BuildingRotationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const degreeTextRef = useRef<HTMLSpanElement>(null);
  const barFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const scrollObj = { value: 0 };
    const ctx = gsap.context(() => {
      gsap.to(scrollObj, {
        value: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top 65%',
          end: 'bottom 35%',
          scrub: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            const deg = Math.round(self.progress * 360) % 360;
            if (degreeTextRef.current) {
              degreeTextRef.current.textContent = `${deg}°`;
            }
            if (barFillRef.current) {
              barFillRef.current.style.width = `${Math.round(self.progress * 100)}%`;
            }
          },
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className="cinematic-rotation-container" id="cinematic-rotation-section" ref={sectionRef}>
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
              <RotatingTowerRig progressRef={progressRef} />
            </Suspense>
          </Canvas>
        </div>

        {/* Unobtrusive Minimalist Luxury Corner Framing */}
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
              <span className="dial-value" ref={degreeTextRef}>0°</span>
              <span className="dial-label">SCROLL TO ROTATE</span>
            </div>
            <div className="rotation-progress-bar">
              <div className="rotation-progress-fill" ref={barFillRef} style={{ width: '0%' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
