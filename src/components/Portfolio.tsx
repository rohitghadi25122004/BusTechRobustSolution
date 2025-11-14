import React, { useRef } from 'react';
import styled from 'styled-components';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import Header from './Header';
import { FaExternalLinkAlt, FaCode, FaMobileAlt, FaPaintBrush, FaGamepad } from 'react-icons/fa';

const PORTFOLIO = [
  {
    title: 'Modern Web App',
    desc: 'A full-stack web application with real-time features and a beautiful UI.',
    icon: <FaCode />, link: 'https://yourwebapp.com',
  },
  {
    title: 'Mobile App',
    desc: 'A cross-platform mobile app with advanced animations and offline support.',
    icon: <FaMobileAlt />, link: 'https://yourmobileapp.com',
  },
  {
    title: 'Brand Design',
    desc: 'A complete branding package with logo, guidelines, and assets.',
    icon: <FaPaintBrush />, link: 'https://yourbrand.com',
  },
  {
    title: '3D Game',
    desc: 'A browser-based 3D game with multiplayer and stunning graphics.',
    icon: <FaGamepad />, link: 'https://yourgame.com',
  },
];

const PortfolioSection = styled.section`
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

const PortfolioContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Title = styled.h2`
  color: #00d8ff;
  font-size: 2.1rem;
  margin-bottom: 2.2rem;
  text-align: center;
  font-weight: 700;
  letter-spacing: 1px;
`;

// Unique 3D Animation for Portfolio Page (Icosahedron)
function Portfolio3D() {
  const group = useRef<any>(null);
  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = clock.getElapsedTime() * 0.35;
      group.current.rotation.x = Math.sin(clock.getElapsedTime() / 2.5) * 0.18;
    }
  });
  return (
    <Float speed={1.2} rotationIntensity={0.5} floatIntensity={1.2}>
      <group ref={group}>
        <mesh castShadow receiveShadow>
          <icosahedronGeometry args={[1.3, 0]} />
          <meshStandardMaterial color="#00c6ff" metalness={0.8} roughness={0.18} emissive="#00c6ff" emissiveIntensity={0.18} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.38, 0]} />
          <meshStandardMaterial color="#00eaff" emissive="#00eaff" emissiveIntensity={0.7} transparent opacity={0.13} />
        </mesh>
      </group>
    </Float>
  );
}

const Portfolio3DBox = styled.div`
  width: 320px;
  height: 220px;
  margin: 0 auto 2.5rem auto;
  @media (max-width: 900px) {
    width: 220px;
    height: 140px;
  }
  @media (max-width: 600px) {
    width: 98vw;
    height: 100px;
    min-width: 0;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(260px, 1fr));
  gap: 2.5rem 2rem;
  width: 100%;
  margin-top: 2.5rem;
  justify-items: center;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 1.5rem 1rem;
  }
`;

const PortfolioCard = styled.a`
  background: linear-gradient(120deg, #232526 0%, #2c5364 100%);
  border-radius: 1.5rem;
  box-shadow: 0 4px 24px rgba(0,0,0,0.18);
  color: #fff;
  font-size: 1.15rem;
  font-weight: 600;
  padding: 2.2rem 1.2rem 1.7rem 1.2rem;
  text-align: center;
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(.25,.8,.25,1), box-shadow 0.35s, filter 0.35s;
  will-change: transform, box-shadow, filter;
  outline: none;
  border: none;
  position: relative;
  z-index: 1;
  perspective: 600px;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.1rem;
  &:hover, &:focus {
    transform: scale(1.13) perspective(600px) rotateY(8deg) rotateX(4deg);
    box-shadow: 0 0 48px 12px #00aaffcc, 0 4px 32px rgba(0,0,0,0.22);
    filter: drop-shadow(0 0 24px #00aaffcc);
    background: linear-gradient(120deg, #1a2a3a 0%, #00aaff 100%);
    outline: none;
  }
  @media (max-width: 600px) {
    font-size: 1rem;
    padding: 1.2rem 0.7rem;
    border-radius: 1rem;
  }
`;

const PortfolioIcon = styled.div`
  font-size: 2.2rem;
  color: #00eaff;
  margin-bottom: 0.2rem;
`;

// Small 3D animation for each portfolio item (spinning octahedron)
function PortfolioMini3D() {
  const mesh = useRef<any>(null);
  useFrame(({ clock }) => {
    if (mesh.current) {
      mesh.current.rotation.y = clock.getElapsedTime() * 0.7;
      mesh.current.rotation.x = Math.sin(clock.getElapsedTime() / 1.5) * 0.7;
    }
  });
  return (
    <mesh ref={mesh} scale={0.7} position={[0, 0.2, 0]}>
      <octahedronGeometry args={[0.7]} />
      <meshStandardMaterial color="#00eaff" metalness={0.7} roughness={0.18} emissive="#00eaff" emissiveIntensity={0.18} />
    </mesh>
  );
}

const Mini3DBox = styled.div`
  width: 60px;
  height: 60px;
  margin: 0 auto 0.2rem auto;
`;

const Portfolio: React.FC = () => (
  <>
    <Header />
    <PortfolioSection>
      <PortfolioContainer>
        <Title>Our Portfolio</Title>
        <Portfolio3DBox>
          <Canvas shadows camera={{ position: [0, 0, 6], fov: 50 }}>
            <ambientLight intensity={0.7} />
            <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
            <Portfolio3D />
            <Environment preset="city" />
          </Canvas>
        </Portfolio3DBox>
        <Grid>
          {PORTFOLIO.map((item) => (
            <PortfolioCard href={item.link} key={item.title} target="_blank" rel="noopener noreferrer">
              <PortfolioIcon>{item.icon}</PortfolioIcon>
              <Mini3DBox>
                <Canvas camera={{ position: [0, 0, 3], fov: 50 }} style={{ background: 'transparent' }}>
                  <ambientLight intensity={0.7} />
                  <directionalLight position={[2, 2, 2]} intensity={1.2} />
                  <PortfolioMini3D />
                </Canvas>
              </Mini3DBox>
              <div style={{ fontWeight: 700, fontSize: '1.15rem', marginBottom: 4 }}>{item.title}</div>
              <div style={{ fontWeight: 400, fontSize: '1rem', color: '#cfd8dc', marginBottom: 6 }}>{item.desc}</div>
              <span style={{ color: '#00eaff', fontSize: '1.1rem', marginTop: 2, display: 'inline-block' }}>
                <FaExternalLinkAlt />
              </span>
            </PortfolioCard>
          ))}
        </Grid>
      </PortfolioContainer>
    </PortfolioSection>
  </>
);

export default Portfolio; 