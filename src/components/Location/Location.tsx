import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Location3DScene } from '../../scenes/Location3DScene';
import { LOCATION_POINTS } from '../../data/projectData';
import { MapPin, Navigation, Info } from 'lucide-react';
import './Location.css';

export const Location: React.FC = () => {
  const [selectedPoint, setSelectedPoint] = useState<(typeof LOCATION_POINTS)[0]>(LOCATION_POINTS[0]);

  return (
    <section className="location-section" id="location">
      <div className="location-header">
        <div className="section-tag">
          <Navigation size={14} color="#CF8F7D" />
          <span>STRATEGIC POSITIONING</span>
        </div>
        <h2 className="location-title">
          INTERACTIVE 3D URBAN MAP <br />
          <span className="editorial-italic accent-text">DANILOVSKY & DERBENEVSKAYA</span>
        </h2>
        <p className="location-subtitle">
          Explore key landmarks, cultural hubs, transit nodes, and scenic waterfront parks surrounding the ERA Quarter.
        </p>
      </div>

      <div className="location-canvas-box">
        {/* 3D WebGL Canvas */}
        <div className="location-canvas-wrap">
          <Canvas gl={{ antialias: true, alpha: true }}>
            <PerspectiveCamera makeDefault position={[0, 24, 30]} fov={45} />
            <ambientLight intensity={0.5} />
            <directionalLight position={[20, 30, 20]} intensity={1.8} color="#CF8F7D" />
            <directionalLight position={[-20, 20, -20]} intensity={1.2} color="#5e82a6" />

            <Suspense fallback={null}>
              <Location3DScene
                onSelectPoint={(pt) => setSelectedPoint(pt)}
                selectedPointId={selectedPoint.id}
              />
            </Suspense>

            <OrbitControls
              enableZoom={true}
              maxDistance={50}
              minDistance={15}
              maxPolarAngle={Math.PI / 2 - 0.1}
              minPolarAngle={Math.PI / 6}
            />
          </Canvas>
          <div className="canvas-hint">Drag to rotate • Scroll to zoom • Click markers to view details</div>
        </div>

        {/* Sidebar Landmark Details */}
        <div className="location-info-panel">
          <div className="panel-header">
            <MapPin size={18} color="#CF8F7D" />
            <h3>POINTS OF INTEREST</h3>
          </div>

          <div className="location-list">
            {LOCATION_POINTS.map((pt) => (
              <button
                key={pt.id}
                type="button"
                className={`location-list-item ${selectedPoint.id === pt.id ? 'active' : ''}`}
                onClick={() => setSelectedPoint(pt)}
              >
                <div className="item-marker-icon">
                  <span className="dot" />
                </div>
                <div className="item-text">
                  <h4>{pt.name}</h4>
                  <p>{pt.desc}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="active-point-card">
            <span className="card-lbl">SELECTED LANDMARK</span>
            <h4 className="active-title">{selectedPoint.name}</h4>
            <p className="active-desc">{selectedPoint.desc}</p>
            <div className="status-row">
              <Info size={14} color="#CF8F7D" />
              <span>Direct pedestrian & highway accessibility</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
