import React, { useEffect, useRef, useState } from 'react';

const TRAIL_LENGTH = 14; // Shorter, sharper trail
const TRAIL_DURATION = 700; // ms, shorter duration
const PARTICLE_LIFETIME = 400; // ms
const PARTICLE_COUNT = 7; // Number of particles per move
const PARTICLE_SPREAD = 22; // px, how far particles can spray

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function getPath(points: {x: number, y: number}[]) {
  if (points.length < 2) return '';
  let d = `M ${points[0].x},${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const p = points[i];
    d += ` Q ${lerp(points[i-1].x, p.x, 0.5)},${lerp(points[i-1].y, p.y, 0.5)} ${p.x},${p.y}`;
  }
  return d;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  t: number;
}

const CurvedCursor: React.FC = () => {
  const [trail, setTrail] = useState<{x: number, y: number, t: number}[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const lastPos = useRef<{x: number, y: number} | null>(null);

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      const now = Date.now();
      setTrail(trail => [
        ...trail.filter(p => now - p.t < TRAIL_DURATION),
        { x: e.clientX, y: e.clientY, t: now }
      ].slice(-TRAIL_LENGTH));

      // Particle spray
      const newParticles: Particle[] = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const angle = Math.random() * 2 * Math.PI;
        const speed = Math.random() * 0.7 + 0.7;
        newParticles.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed * PARTICLE_SPREAD,
          vy: Math.sin(angle) * speed * PARTICLE_SPREAD,
          t: now
        });
      }
      setParticles(particles => [
        ...particles.filter(p => now - p.t < PARTICLE_LIFETIME),
        ...newParticles
      ]);
      lastPos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handle);
    return () => window.removeEventListener('mousemove', handle);
  }, []);

  // Animate particles
  useEffect(() => {
    const interval = setInterval(() => {
      setParticles(particles => {
        const now = Date.now();
        return particles.filter(p => now - p.t < PARTICLE_LIFETIME);
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const now = Date.now();
  const visibleTrail = trail.filter(p => now - p.t < TRAIL_DURATION);
  const path = getPath(visibleTrail);

  return (
    <svg
      style={{
        position: 'fixed',
        top: 0, left: 0, width: '100vw', height: '100vh',
        pointerEvents: 'none', zIndex: 10000,
      }}
    >
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <radialGradient id="particleGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="1" />
          <stop offset="60%" stopColor="#00c6ff" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#00c6ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Trail */}
      <path
        d={path}
        stroke="#00c6ff"
        strokeWidth="5"
        fill="none"
        filter="url(#glow)"
        opacity="0.95"
        style={{ transition: 'opacity 0.2s' }}
      />
      {/* Particles */}
      {particles.map((p, i) => {
        const age = (now - p.t) / PARTICLE_LIFETIME;
        const px = p.x + p.vx * age;
        const py = p.y + p.vy * age;
        return (
          <circle
            key={i}
            cx={px}
            cy={py}
            r={6 - 5 * age}
            fill="url(#particleGlow)"
            opacity={1 - age}
          />
        );
      })}
    </svg>
  );
};

export default CurvedCursor; 