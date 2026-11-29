import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';

/**
 * Custom pointed Art Deco fin geometry matching the ERA architectural facade:
 * Vertical copper/terracotta rib tapering to a pointed Gothic/Art Deco arch leaf at the top.
 */
function createPointedFinGeometry(finWidth: number, finHeight: number, finDepth: number): THREE.ExtrudeGeometry {
  const halfW = finWidth / 2;
  const bodyH = finHeight * 0.84;
  const shape = new THREE.Shape();
  shape.moveTo(-halfW, 0);
  shape.lineTo(halfW, 0);
  shape.lineTo(halfW, bodyH);
  shape.quadraticCurveTo(halfW, finHeight * 0.94, 0, finHeight);
  shape.quadraticCurveTo(-halfW, finHeight * 0.94, -halfW, bodyH);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: finDepth,
    bevelEnabled: true,
    bevelThickness: finDepth * 0.18,
    bevelSize: finWidth * 0.12,
    bevelSegments: 2,
    curveSegments: 8,
  });
  geo.center();
  return geo;
}

/**
 * Faithful 3D architectural recreation of the ERA Quarter stepped Art Deco towers (GAFA Bureau):
 * - Dark granite podium base with monumental illuminated arched entrance portico
 * - Warm ivory limestone core facades with rhythmic vertical copper/terracotta pointed fins
 * - Recessed warm-lit residential window bays between fins
 * - Stepped setback upper tiers crowned with tapering copper fins and subtle uplighting
 */
export const DetailedArtDecoTower: React.FC<{
  position: [number, number, number];
  height: number;
  width: number;
  tiers?: number;
  rotationY?: number;
  baseColor?: string;
  glowIntensity?: number;
}> = ({
  position,
  height,
  width,
  tiers = 5,
  rotationY = 0,
  baseColor = '#d8cec4',
  glowIntensity = 1.0,
}) => {
  const groupRef = useRef<THREE.Group>(null);

  const tierConfig = useMemo(() => {
    const list = [];
    const tierHeight = height / tiers;
    let w = width;
    let d = width * 0.84;

    for (let i = 0; i < tiers; i++) {
      const y = i * tierHeight + tierHeight / 2;
      const finCount = Math.max(3, Math.round(w * 1.45));
      list.push({
        w,
        h: tierHeight * 0.99,
        d,
        y,
        isBase: i === 0,
        isCrown: i === tiers - 1,
        finCount,
      });
      w *= i === 0 ? 0.88 : 0.82;
      d *= i === 0 ? 0.88 : 0.82;
    }
    return list;
  }, [height, width, tiers]);

  const finGeometries = useMemo(
    () => tierConfig.map((t) => createPointedFinGeometry(0.14, t.h * 0.98, 0.16)),
    [tierConfig]
  );

  const copperMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#c87c5a',
        emissive: '#7a3b20',
        emissiveIntensity: 0.22 * glowIntensity,
        metalness: 0.72,
        roughness: 0.28,
      }),
    [glowIntensity]
  );

  const stoneMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: baseColor.startsWith('#0') ? '#d5cbc0' : baseColor,
        roughness: 0.55,
        metalness: 0.12,
      }),
    [baseColor]
  );

  const graniteMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#19212c',
        roughness: 0.25,
        metalness: 0.6,
      }),
    []
  );

  const warmGlassMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1b2b3d',
        emissive: '#f0b878',
        emissiveIntensity: 0.35 * glowIntensity,
        roughness: 0.1,
        metalness: 0.85,
      }),
    [glowIntensity]
  );

  const darkGlassMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0e1d30',
        roughness: 0.08,
        metalness: 0.92,
      }),
    []
  );

  return (
    <group ref={groupRef} position={position} rotation={[0, rotationY, 0]}>
      {tierConfig.map((t, idx) => {
        const finGeo = finGeometries[idx];
        const finOffsets = Array.from({ length: t.finCount }, (_, f) => {
          if (t.finCount === 1) return 0;
          return -t.w * 0.44 + (f / (t.finCount - 1)) * (t.w * 0.88);
        });
        const sideFinCount = Math.max(3, Math.round(t.d * 1.45));
        const sideOffsets = Array.from({ length: sideFinCount }, (_, f) => {
          if (sideFinCount === 1) return 0;
          return -t.d * 0.42 + (f / (sideFinCount - 1)) * (t.d * 0.84);
        });

        return (
          <group key={idx} position={[0, t.y, 0]}>
            {/* Core Stone or Granite Mass */}
            <mesh castShadow receiveShadow material={t.isBase ? graniteMaterial : stoneMaterial}>
              <boxGeometry args={[t.w, t.h, t.d]} />
            </mesh>

            {/* Stepped Terrace Rim Cap */}
            <mesh position={[0, t.h / 2 + 0.03, 0]} material={copperMaterial}>
              <boxGeometry args={[t.w * 1.02, 0.06, t.d * 1.02]} />
            </mesh>

            {/* Front & Rear Window Bays */}
            {finOffsets.slice(0, -1).map((xPos, wIdx) => {
              const nextX = finOffsets[wIdx + 1];
              const bayX = (xPos + nextX) / 2;
              const bayW = Math.max(0.1, nextX - xPos - 0.14);
              const isWarm = (wIdx + idx) % 2 === 0;
              const glassMat = isWarm ? warmGlassMaterial : darkGlassMaterial;

              return (
                <group key={`bay-fb-${wIdx}`}>
                  <mesh position={[bayX, -t.h * 0.04, t.d / 2 + 0.015]} material={glassMat}>
                    <boxGeometry args={[bayW, t.h * 0.82, 0.02]} />
                  </mesh>
                  <mesh position={[bayX, -t.h * 0.04, -t.d / 2 - 0.015]} material={glassMat}>
                    <boxGeometry args={[bayW, t.h * 0.82, 0.02]} />
                  </mesh>
                </group>
              );
            })}

            {/* Pointed Copper Architectural Fins — Front & Rear */}
            {finOffsets.map((xPos, fIdx) => (
              <group key={`fin-fb-${fIdx}`}>
                <mesh
                  geometry={finGeo}
                  material={copperMaterial}
                  position={[xPos, 0.06, t.d / 2 + 0.07]}
                />
                <mesh
                  geometry={finGeo}
                  material={copperMaterial}
                  position={[xPos, 0.06, -t.d / 2 - 0.07]}
                  rotation={[0, Math.PI, 0]}
                />
              </group>
            ))}

            {/* Pointed Copper Architectural Fins — Left & Right Sides */}
            {sideOffsets.map((zPos, sIdx) => (
              <group key={`fin-lr-${sIdx}`}>
                <mesh
                  geometry={finGeo}
                  material={copperMaterial}
                  position={[t.w / 2 + 0.07, 0.06, zPos]}
                  rotation={[0, Math.PI / 2, 0]}
                />
                <mesh
                  geometry={finGeo}
                  material={copperMaterial}
                  position={[-t.w / 2 - 0.07, 0.06, zPos]}
                  rotation={[0, -Math.PI / 2, 0]}
                />
              </group>
            ))}

            {/* Ground Tier Illuminated Arched Entrance Portico */}
            {t.isBase && (
              <group position={[0, -t.h * 0.16, t.d / 2 + 0.12]}>
                <mesh material={copperMaterial}>
                  <torusGeometry args={[t.w * 0.16, 0.09, 10, 24, Math.PI]} />
                </mesh>
                <mesh position={[0, -t.h * 0.14, -0.04]} material={warmGlassMaterial}>
                  <boxGeometry args={[t.w * 0.3, t.h * 0.34, 0.05]} />
                </mesh>
                <pointLight color="#ffbe86" intensity={1.8 * glowIntensity} distance={9} position={[0, 0, 0.6]} />
              </group>
            )}
          </group>
        );
      })}

      {/* Warm Uplighting Crown Beacon */}
      <pointLight
        color="#e89e76"
        intensity={2.4 * glowIntensity}
        distance={22}
        position={[0, height + 1.5, 2]}
      />
    </group>
  );
};
