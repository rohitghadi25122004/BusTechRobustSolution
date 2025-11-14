import React, { useRef } from 'react';
import styled from 'styled-components';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import Header from './Header';
import { FaLaptopCode, FaBullhorn, FaUsers, FaFileInvoiceDollar, FaIdCard, FaMobileAlt, FaGamepad, FaPaintBrush } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const SERVICES = [
  { label: 'Portfolio Website', icon: <FaLaptopCode />, link: '/services/portfolio' },
  { label: 'Digital Marketing', icon: <FaBullhorn />, link: '/services/marketing' },
  { label: 'Social Media Handling', icon: <FaUsers />, link: '/services/social' },
  { label: 'Tax Management', icon: <FaFileInvoiceDollar />, link: '/services/tax' },
  { label: 'Driving Licence', icon: <FaIdCard />, link: '/services/licence' },
  { label: 'App Development', icon: <FaMobileAlt />, link: '/services/app' },
  { label: 'Game Development', icon: <FaGamepad />, link: '/services/game' },
  { label: 'Graphic Designing', icon: <FaPaintBrush />, link: '/services/design' },
];

const ServicesSection = styled.section`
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

const ServicesContainer = styled.div`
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

// Unique 3D Animation for Services Page (Torus Knot)
function Services3D() {
  const group = useRef<any>(null);
  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = clock.getElapsedTime() * 0.4;
      group.current.rotation.x = Math.sin(clock.getElapsedTime() / 2.5) * 0.2;
    }
  });
  return (
    <Float speed={1.2} rotationIntensity={0.5} floatIntensity={1.2}>
      <group ref={group}>
        <mesh castShadow receiveShadow>
          <torusKnotGeometry args={[1.2, 0.38, 120, 16]} />
          <meshStandardMaterial color="#00c6ff" metalness={0.8} roughness={0.18} emissive="#00c6ff" emissiveIntensity={0.18} />
        </mesh>
        <mesh>
          <torusKnotGeometry args={[1.25, 0.45, 120, 16]} />
          <meshStandardMaterial color="#00eaff" emissive="#00eaff" emissiveIntensity={0.7} transparent opacity={0.13} />
        </mesh>
      </group>
    </Float>
  );
}

const Services3DBox = styled.div`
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
  grid-template-columns: repeat(4, minmax(180px, 1fr));
  gap: 2.5rem 2rem;
  width: 100%;
  margin-top: 2.5rem;
  justify-items: center;
  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(180px, 1fr));
    gap: 1.5rem 1rem;
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 1.1rem;
  }
`;

const ServiceCard = styled(Link)`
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

const ServiceIcon = styled.div`
  font-size: 2.2rem;
  color: #00eaff;
  margin-bottom: 0.2rem;
`;

// Small 3D animation for each service (spinning tetrahedron)
function ServiceMini3D() {
  const mesh = useRef<any>(null);
  useFrame(({ clock }) => {
    if (mesh.current) {
      mesh.current.rotation.y = clock.getElapsedTime() * 0.7;
      mesh.current.rotation.x = Math.sin(clock.getElapsedTime() / 1.5) * 0.7;
    }
  });
  return (
    <mesh ref={mesh} scale={0.7} position={[0, 0.2, 0]}>
      <tetrahedronGeometry args={[0.7]} />
      <meshStandardMaterial color="#00eaff" metalness={0.7} roughness={0.18} emissive="#00eaff" emissiveIntensity={0.18} />
    </mesh>
  );
}

const Mini3DBox = styled.div`
  width: 60px;
  height: 60px;
  margin: 0 auto 0.2rem auto;
`;

const Services: React.FC = () => (
  <>
    <Header />
    <ServicesSection>
      <ServicesContainer>
        <Title>Our Services</Title>
        <Services3DBox>
          <Canvas shadows camera={{ position: [0, 0, 6], fov: 50 }}>
            <ambientLight intensity={0.7} />
            <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
            <Services3D />
            <Environment preset="city" />
          </Canvas>
        </Services3DBox>
        <Grid>
          {SERVICES.map((service) => (
            <ServiceCard to={service.link} key={service.label}>
              <ServiceIcon>{service.icon}</ServiceIcon>
              <Mini3DBox>
                <Canvas camera={{ position: [0, 0, 3], fov: 50 }} style={{ background: 'transparent' }}>
                  <ambientLight intensity={0.7} />
                  <directionalLight position={[2, 2, 2]} intensity={1.2} />
                  <ServiceMini3D />
                </Canvas>
              </Mini3DBox>
              {service.label}
            </ServiceCard>
          ))}
        </Grid>
      </ServicesContainer>
    </ServicesSection>
  </>
);

export default Services; 