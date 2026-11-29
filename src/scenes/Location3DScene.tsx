import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { LOCATION_POINTS } from '../data/projectData';
import { DetailedArtDecoTower } from './DetailedArtDecoTower';

export const Location3DScene: React.FC<{
  onSelectPoint?: (point: (typeof LOCATION_POINTS)[0]) => void;
  selectedPointId?: number | null;
}> = ({ onSelectPoint, selectedPointId }) => {
  const mapGroupRef = useRef<THREE.Group>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  // Slow subtle rotation for interactive aerial view
  useFrame((state) => {
    if (mapGroupRef.current) {
      mapGroupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.05;
    }
  });

  return (
    <group ref={mapGroupRef} position={[0, -2, 0]}>
      {/* Surrounding urban street grid representation */}
      <gridHelper args={[80, 40, '#CF8F7D', '#0d264f']} position={[0, 0, 0]} />

      {/* Moskva River Bend simulation */}
      <mesh rotation={[-Math.PI / 2, 0, 0.4]} position={[-15, 0.05, 5]}>
        <planeGeometry args={[100, 18]} />
        <meshStandardMaterial color="#020813" roughness={0.05} metalness={0.9} />
      </mesh>

      {/* Surrounding contextual cityscape blocks */}
      {Array.from({ length: 45 }).map((_, i) => {
        const angle = (i / 45) * Math.PI * 2;
        const radius = 12 + (i % 6) * 4.5;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const height = 2 + (i % 5) * 2.5;

        // Skip center where ERA towers stand
        if (Math.abs(x) < 5 && Math.abs(z) < 5) return null;

        return (
          <mesh key={i} position={[x, height / 2, z]}>
            <boxGeometry args={[2.8, height, 2.8]} />
            <meshStandardMaterial
              color="#071b3b"
              roughness={0.6}
              metalness={0.3}
              transparent
              opacity={0.7}
            />
          </mesh>
        );
      })}

      {/* ERA Complex Towers highlighted at the origin */}
      <group position={[0, 0, 0]}>
        <DetailedArtDecoTower position={[-1.5, 0, -0.8]} height={10} width={2.1} tiers={4} baseColor="#dcd2c8" glowIntensity={1.1} />
        <DetailedArtDecoTower position={[1.5, 0, 0.4]} height={12.5} width={2.3} tiers={5} baseColor="#e0d6cc" glowIntensity={1.2} />
        <DetailedArtDecoTower position={[0.1, 0, 2.0]} height={8.5} width={1.9} tiers={3} baseColor="#d0c5ba" glowIntensity={1.0} />

        {/* Pulsing beacon marker on ERA */}
        <mesh position={[0, 14, 0]}>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>

      {/* Interactive Location Markers */}
      {LOCATION_POINTS.map((pt) => {
        const isSelected = selectedPointId === pt.id;
        const isHovered = hoveredId === pt.id;

        return (
          <group
            key={pt.id}
            position={[pt.coords[0], pt.coords[1] + 1.2, pt.coords[2]]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectPoint?.(pt);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredId(pt.id);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              setHoveredId(null);
              document.body.style.cursor = 'auto';
            }}
          >
            {/* Vertical pin beam */}
            <mesh position={[0, 1.5, 0]}>
              <cylinderGeometry args={[0.06, 0.06, 3, 8]} />
              <meshBasicMaterial
                color={pt.type === 'residence' ? '#CF8F7D' : '#F8F0E8'}
                transparent
                opacity={0.8}
              />
            </mesh>

            {/* Glowing marker head */}
            <mesh position={[0, 3.2, 0]}>
              <sphereGeometry args={[isHovered || isSelected ? 0.7 : 0.45, 16, 16]} />
              <meshStandardMaterial
                color={pt.type === 'residence' ? '#CF8F7D' : '#ffffff'}
                emissive={pt.type === 'residence' ? '#C07863' : '#a08070'}
                emissiveIntensity={isSelected ? 2.5 : 1.2}
              />
            </mesh>

            {/* Floating marker label */}
            <Html position={[0, 4.2, 0]} center distanceFactor={25} style={{ pointerEvents: 'none' }}>
              <div
                style={{
                  background: isSelected ? 'rgba(192, 120, 99, 0.95)' : 'rgba(5, 25, 54, 0.85)',
                  border: '1px solid #CF8F7D',
                  color: '#F8F0E8',
                  padding: '6px 14px',
                  borderRadius: '2px',
                  fontSize: '11px',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  whiteSpace: 'nowrap',
                  textTransform: 'uppercase',
                  backdropFilter: 'blur(6px)',
                  boxShadow: isSelected ? '0 0 15px rgba(207, 143, 125, 0.6)' : 'none',
                  transition: 'all 0.3s ease'
                }}
              >
                {pt.name}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
};
