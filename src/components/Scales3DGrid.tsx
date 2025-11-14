import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Mesh } from 'three';

const GRID_SIZE = 7;
const SCALE_GAP = 0.5;
const BAR_WIDTH = 0.6;
const BAR_DEPTH = 0.6;
const BAR_HEIGHT = 1.2;

const AnimatedScale: React.FC<{
  position: [number, number, number];
  color: string;
}> = ({ position, color }) => {
  const mesh = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [scale, setScale] = useState(1);

  useFrame(() => {
    setScale((prev) => prev + ((hovered ? 1.7 : 1) - prev) * 0.15);
    if (mesh.current) {
      mesh.current.scale.y = scale;
    }
  });

  return (
    <mesh
      ref={mesh}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[BAR_WIDTH, BAR_HEIGHT, BAR_DEPTH]} />
      <meshStandardMaterial
        color={color}
        metalness={0.7}
        roughness={0.25}
        emissive={hovered ? color : '#222'}
        emissiveIntensity={hovered ? 0.7 : 0.2}
      />
    </mesh>
  );
};

const Scales3DGrid: React.FC = () => {
  // Generate a grid of positions and colors
  const bars = [];
  for (let x = 0; x < GRID_SIZE; x++) {
    for (let z = 0; z < GRID_SIZE; z++) {
      const pos: [number, number, number] = [
        (x - GRID_SIZE / 2) * (BAR_WIDTH + SCALE_GAP),
        BAR_HEIGHT / 2,
        (z - GRID_SIZE / 2) * (BAR_DEPTH + SCALE_GAP),
      ];
      const color = `hsl(${(x * 40 + z * 30) % 360}, 80%, 60%)`;
      bars.push(<AnimatedScale key={`${x}-${z}`} position={pos} color={color} />);
    }
  }

  return (
    <div style={{ width: '100%', height: 400, maxWidth: 800, margin: '0 auto' }}>
      <Canvas camera={{ position: [0, 8, 16], fov: 50 }} shadows>
        <ambientLight intensity={0.6} />
        <directionalLight
          position={[10, 20, 10]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <group>{bars}</group>
        <mesh receiveShadow position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[40, 40]} />
          <meshStandardMaterial color="#232526" />
        </mesh>
      </Canvas>
    </div>
  );
};

export default Scales3DGrid; 