import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { Group } from 'three';

const AnimatedSpheres: React.FC = () => {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(clock.getElapsedTime() / 2) * 0.5;
      group.current.rotation.x = Math.cos(clock.getElapsedTime() / 3) * 0.2;
    }
  });
  return (
    <group ref={group}>
      {[...Array(12)].map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.sin((i / 12) * Math.PI * 2) * 6,
            Math.cos((i / 12) * Math.PI * 2) * 3,
            Math.cos((i / 12) * Math.PI * 2) * 6
          ]}
        >
          <sphereGeometry args={[0.7, 32, 32]} />
          <meshStandardMaterial
            color={`hsl(${(i * 30 + Date.now() / 50) % 360}, 80%, 60%)`}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
};

const Live3DBackground: React.FC = () => (
  <div style={{
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    zIndex: 0,
    pointerEvents: 'none',
    background: 'linear-gradient(120deg, #232526 0%, #2c5364 100%)',
  }}>
    <Canvas camera={{ position: [0, 0, 16], fov: 60 }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[10, 10, 10]} intensity={1.2} />
      <AnimatedSpheres />
      <Environment preset="sunset" />
    </Canvas>
  </div>
);

export default Live3DBackground; 