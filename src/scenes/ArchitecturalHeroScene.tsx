import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Procedural Art Deco Tower Component
export const ArtDecoTower: React.FC<{
  position: [number, number, number];
  height: number;
  width: number;
  steppedTiers?: number;
  rotationY?: number;
  color?: string;
  glowColor?: string;
  wireframeHighlight?: boolean;
}> = ({
  position,
  height,
  width,
  steppedTiers = 4,
  rotationY = 0,
  color = '#051936',
  glowColor = '#C07863',
  wireframeHighlight = true
}) => {
  const groupRef = useRef<THREE.Group>(null);

  // Generate tiered skyscraper geometry
  const tiers = useMemo(() => {
    const list = [];
    const tierHeight = height / steppedTiers;
    let currentWidth = width;
    let currentDepth = width * 0.85;

    for (let i = 0; i < steppedTiers; i++) {
      const yPos = i * tierHeight + tierHeight / 2;
      list.push({
        w: currentWidth,
        h: tierHeight * 0.98,
        d: currentDepth,
        y: yPos
      });
      // Art Deco stepped setbacks
      currentWidth *= 0.82;
      currentDepth *= 0.82;
    }
    return list;
  }, [height, width, steppedTiers]);

  // Subtle breathing/floating effect
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.4 + position[0]) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={[0, rotationY, 0]}>
      {tiers.map((t, idx) => (
        <group key={idx} position={[0, t.y, 0]}>
          {/* Main solid massing */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[t.w, t.h, t.d]} />
            <meshStandardMaterial
              color={color}
              metalness={0.85}
              roughness={0.2}
              envMapIntensity={1.2}
            />
          </mesh>

          {/* Art Deco edge glow borders */}
          {wireframeHighlight && (
            <lineSegments>
              <edgesGeometry args={[new THREE.BoxGeometry(t.w * 1.002, t.h * 1.002, t.d * 1.002)]} />
              <lineBasicMaterial color={glowColor} linewidth={1.5} transparent opacity={0.65} />
            </lineSegments>
          )}

          {/* Vertical fluting / architectural pilasters */}
          {idx === 0 && (
            <>
              {[-t.w * 0.35, -t.w * 0.15, t.w * 0.15, t.w * 0.35].map((xOffset, pIdx) => (
                <mesh key={pIdx} position={[xOffset, 0, t.d / 2 + 0.05]}>
                  <boxGeometry args={[0.08 * t.w, t.h * 0.95, 0.08]} />
                  <meshStandardMaterial color={glowColor} metalness={0.9} roughness={0.1} />
                </mesh>
              ))}
            </>
          )}
        </group>
      ))}

      {/* Spire / Crown illumination at the top */}
      <mesh position={[0, height + 1.2, 0]}>
        <coneGeometry args={[width * 0.2, 2.5, 4]} />
        <meshStandardMaterial
          color="#CF8F7D"
          emissive="#C07863"
          emissiveIntensity={1.5}
          metalness={0.9}
        />
      </mesh>
    </group>
  );
};

// Shimmering reflective river plane
export const RiverPlane: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.01;
    }
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 10]}>
      <planeGeometry args={[120, 80, 32, 32]} />
      <meshStandardMaterial
        color="#030e1f"
        metalness={0.95}
        roughness={0.1}
        transparent
        opacity={0.88}
      />
    </mesh>
  );
};

// Flowing luminous light particles
export const AtmosphericDust: React.FC<{ count?: number }> = ({ count = 250 }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, scales] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const scl = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = Math.random() * 30 - 2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40;
      scl[i] = Math.random() * 0.6 + 0.2;
    }
    return [pos, scl];
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.015;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        color="#CF8F7D"
        transparent
        opacity={0.65}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};
