import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';
import styled from 'styled-components';

// Digital Growth Tree/Network 3D Animation
function GrowthTree3D() {
  const group = useRef<any>(null);
  const timeRef = useRef(0);
  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(clock.getElapsedTime() / 2.5) * 0.18;
    }
    timeRef.current = clock.getElapsedTime();
  });

  // Branches: animate their length (growth) based on time
  const branches = [
    { angle: Math.PI / 6, height: 2.2, x: 1.2, z: 0.7 },
    { angle: -Math.PI / 6, height: 2.1, x: -1.2, z: 0.7 },
    { angle: Math.PI / 3, height: 1.7, x: 1.7, z: -0.7 },
    { angle: -Math.PI / 3, height: 1.7, x: -1.7, z: -0.7 },
    { angle: 0, height: 2.5, x: 0, z: 1.5 },
    { angle: Math.PI, height: 2.5, x: 0, z: -1.5 },
  ];

  // Animate branch growth (0 to 1)
  const t = Math.min(1, Math.max(0, Math.sin(timeRef.current) * 0.5 + 0.5));

  return (
    <Float speed={1.1} rotationIntensity={0.4} floatIntensity={1.1}>
      <group ref={group}>
        {/* Central trunk */}
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.22, 0.32, 2.7, 32]} />
          <meshStandardMaterial color="#00c6ff" metalness={0.7} roughness={0.18} emissive="#00c6ff" emissiveIntensity={0.18} />
        </mesh>
        {/* Branches */}
        {branches.map((b, i) => {
          // Animate branch length
          const grow = 0.5 + 0.5 * Math.sin(timeRef.current + i);
          const length = b.height * (0.5 + 0.5 * t * grow);
          // Branch curve: from trunk to node
          const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0, 1.3, 0),
            new THREE.Vector3(b.x * 0.3, 1.3 + length * 0.4, b.z * 0.3),
            new THREE.Vector3(b.x, 1.3 + length, b.z),
          ]);
          const points = curve.getPoints(32);
          return (
            <line key={i}>
              <bufferGeometry>
                <bufferAttribute
                  attach="attributes-position"
                  args={[new Float32Array(points.flatMap(p => [p.x, p.y, p.z])), 3]}
                />
              </bufferGeometry>
              <lineBasicMaterial color="#00eaff" linewidth={2} />
            </line>
          );
        })}
        {/* Glowing nodes at branch ends */}
        {branches.map((b, i) => {
          // Animate branch length
          const grow = 0.5 + 0.5 * Math.sin(timeRef.current + i);
          const length = b.height * (0.5 + 0.5 * t * grow);
          // Node position
          const pos = new THREE.Vector3(b.x, 1.3 + length, b.z);
          // Pulse effect
          const pulse = 1 + 0.18 * Math.sin(timeRef.current * 2 + i * 1.2);
          return (
            <mesh key={i} position={pos.toArray()}>
              <sphereGeometry args={[0.19 * pulse, 24, 24]} />
              <meshStandardMaterial color="#00eaff" emissive="#00eaff" emissiveIntensity={0.8} />
            </mesh>
          );
        })}
        {/* Shadow */}
        <mesh position={[0, -1.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.5, 32]} />
          <meshStandardMaterial color="#00c6ff" transparent opacity={0.10} />
        </mesh>
      </group>
    </Float>
  );
}

const Responsive3DWrapper = styled.div`
  width: 100%;
  height: 400px;
  max-width: 800px;
  margin: 0 auto;
  @media (max-width: 900px) {
    height: 300px;
    max-width: 98vw;
  }
  @media (max-width: 600px) {
    height: 180px;
    max-width: 100vw;
  }
`;

const Hero3D: React.FC = () => (
  <Responsive3DWrapper>
    <Canvas shadows camera={{ position: [5, 5, 8], fov: 50 }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
      <GrowthTree3D />
      <Environment preset="city" />
      <OrbitControls enablePan={false} enableZoom={false} />
    </Canvas>
  </Responsive3DWrapper>
);

export default Hero3D; 