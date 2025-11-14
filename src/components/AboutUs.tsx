import React, { useRef } from 'react';
import styled from 'styled-components';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import Header from './Header';
// import Footer from './Footer';

const AboutSection = styled.section`
  width: 100vw;
  min-height: 100vh;
  background: linear-gradient(120deg, #232526 0%, #2c5364 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 6rem 0 0 0;
  box-sizing: border-box;
  @media (max-width: 900px) {
    padding: 4.5rem 0 0 0;
  }
  @media (max-width: 600px) {
    padding: 3.2rem 0 0 0;
  }
`;

const AboutContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  justify-content: center;
  gap: 4vw;
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  @media (max-width: 900px) {
    flex-direction: column;
    align-items: center;
    gap: 2rem;
  }
`;

const InfoBox = styled.div`
  background: linear-gradient(120deg, #232526 0%, #2c5364 100%);
  box-shadow: 0 4px 32px rgba(0,0,0,0.18);
  border-radius: 1.5rem;
  padding: 2.5rem 2rem;
  min-width: 320px;
  max-width: 480px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  @media (max-width: 600px) {
    padding: 1.2rem 0.7rem;
    min-width: 0;
    max-width: 98vw;
  }
`;

const Title = styled.h2`
  color: #00d8ff;
  font-size: 2.1rem;
  margin-bottom: 0.7rem;
  text-align: center;
  font-weight: 700;
  letter-spacing: 1px;
`;

const Text = styled.p`
  color: #fff;
  font-size: 1.15rem;
  line-height: 1.7;
  margin-bottom: 0.7rem;
  text-align: center;
  @media (max-width: 600px) {
    font-size: 1rem;
  }
`;

// 3D Network Sphere Animation (symbolizing connection)
function NetworkSphere3D() {
  const group = useRef<any>(null);
  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = clock.getElapsedTime() * 0.35;
      group.current.rotation.x = Math.sin(clock.getElapsedTime() / 2.5) * 0.18;
    }
  });
  // Nodes
  const nodes = Array.from({ length: 10 }, (_, i) => {
    const angle = (i / 10) * Math.PI * 2;
    return (
      <mesh key={i} position={[Math.cos(angle) * 1.8, Math.sin(angle) * 1.8, Math.sin(angle * 2) * 1.1]}>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshStandardMaterial color="#00eaff" emissive="#00eaff" emissiveIntensity={0.7} />
      </mesh>
    );
  });
  // Lines between nodes and center
  const lines = Array.from({ length: 10 }, (_, i) => {
    const angle = (i / 10) * Math.PI * 2;
    const x = Math.cos(angle) * 1.8;
    const y = Math.sin(angle) * 1.8;
    const z = Math.sin(angle * 2) * 1.1;
    return (
      <line key={i}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array([0, 0, 0, x, y, z]), 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#00eaff" linewidth={2} />
      </line>
    );
  });
  return (
    <Float speed={1.1} rotationIntensity={0.4} floatIntensity={1.1}>
      <group ref={group}>
        {/* Central Sphere */}
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[1.1, 48, 48]} />
          <meshStandardMaterial color="#00c6ff" metalness={0.7} roughness={0.18} emissive="#00c6ff" emissiveIntensity={0.18} />
        </mesh>
        {/* Nodes */}
        {nodes}
        {/* Lines */}
        {lines}
        {/* Glow/Aura */}
        <mesh>
          <sphereGeometry args={[1.35, 48, 48]} />
          <meshStandardMaterial color="#00eaff" emissive="#00eaff" emissiveIntensity={0.7} transparent opacity={0.13} />
        </mesh>
        {/* Shadow */}
        <mesh position={[0, -1.7, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.2, 32]} />
          <meshStandardMaterial color="#00c6ff" transparent opacity={0.10} />
        </mesh>
      </group>
    </Float>
  );
}

const Network3DBox = styled.div`
  width: 340px;
  height: 340px;
  margin: 0 auto 1.5rem auto;
  @media (max-width: 900px) {
    width: 260px;
    height: 220px;
  }
  @media (max-width: 600px) {
    width: 98vw;
    height: 160px;
    min-width: 0;
  }
`;

const AboutUs: React.FC = () => (
  <>
    <Header />
    <AboutSection>
      <AboutContainer>
        <InfoBox>
          <Title>About Us</Title>
          <Text>
            Robust Solution is dedicated to delivering innovative, reliable, and scalable tech solutions. Our mission is to empower businesses with cutting-edge technology and exceptional service.
          </Text>
          <Text>
            <b>Our Vision:</b> To be a global leader in digital transformation, making technology accessible and impactful for all.
          </Text>
          <Text>
            <b>Our Mission:</b> To provide robust, future-ready solutions that drive growth, efficiency, and success for our clients.
          </Text>
        </InfoBox>
        <Network3DBox>
          <Canvas shadows camera={{ position: [0, 0, 6], fov: 50 }}>
            <ambientLight intensity={0.7} />
            <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
            <NetworkSphere3D />
            <Environment preset="city" />
          </Canvas>
        </Network3DBox>
      </AboutContainer>
    </AboutSection>
  </>
);

export default AboutUs; 