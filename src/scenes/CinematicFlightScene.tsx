import React, { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { DetailedArtDecoTower } from './DetailedArtDecoTower';

export { DetailedArtDecoTower };

// 3D Spline Flight Controller: Moves the camera smoothly through a 3D path based on scroll progress
export const CameraSplineFlight: React.FC<{ progress: number }> = ({ progress }) => {
  // Define 3D CatmullRomCurve3 through the Art Deco tower quarter
  const spline = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 18, 38),     // High aerial approach
      new THREE.Vector3(8, 14, 24),     // Descending towards East Tower
      new THREE.Vector3(4, 9, 12),      // Banking near Central Spire
      new THREE.Vector3(-5, 6, 4),      // Gliding through inner courtyard
      new THREE.Vector3(0, 4, -4),      // Low waterfront boulevard glide
      new THREE.Vector3(0, 2, -10)      // Settling at grand arched entrance
    ]);
  }, []);

  const lookAtSpline = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 10, 0),
      new THREE.Vector3(2, 8, -2),
      new THREE.Vector3(-2, 7, -4),
      new THREE.Vector3(0, 5, -8),
      new THREE.Vector3(0, 4, -15),
      new THREE.Vector3(0, 3, -18)
    ]);
  }, []);

  useFrame(({ camera }) => {
    const clampedProgress = THREE.MathUtils.clamp(progress, 0, 0.999);
    const camPos = spline.getPointAt(clampedProgress);
    const targetPos = lookAtSpline.getPointAt(clampedProgress);

    // Smooth lerping to avoid abrupt camera shaking
    camera.position.lerp(camPos, 0.12);
    camera.lookAt(targetPos);
  });

  return null;
};

// Glowing Architectural Light Ribbons / Road to Home Path
export const GlowingLightPath: React.FC<{ progress: number }> = ({ progress }) => {
  const linePoints = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(12, 0.1, 30),
      new THREE.Vector3(6, 0.1, 18),
      new THREE.Vector3(2, 0.1, 8),
      new THREE.Vector3(-2, 0.1, 0),
      new THREE.Vector3(0, 0.1, -12)
    ]);
    return curve.getPoints(80);
  }, []);

  const lineGeo = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(linePoints);
  }, [linePoints]);

  return (
    <group>
      <primitive object={new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: '#CF8F7D', linewidth: 2, transparent: true, opacity: 0.85 }))} />
    </group>
  );
};
