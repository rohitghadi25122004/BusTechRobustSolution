import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';

const ContactSection = styled.section`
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

const ContactContainer = styled.div`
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

const FormBox = styled.div`
  background: linear-gradient(120deg, #232526 0%, #2c5364 100%);
  box-shadow: 0 4px 32px rgba(0,0,0,0.18);
  border-radius: 1.5rem;
  padding: 2.5rem 2rem;
  min-width: 320px;
  max-width: 420px;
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

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
`;

const Input = styled.input`
  padding: 0.9rem 1.1rem;
  border-radius: 0.7rem;
  border: none;
  font-size: 1.1rem;
  background: #232526;
  color: #fff;
  box-shadow: 0 2px 8px #00aaff22;
  outline: none;
  transition: box-shadow 0.2s;
  &:focus {
    box-shadow: 0 4px 16px #00aaff55;
    background: #232536;
  }
`;

const TextArea = styled.textarea`
  padding: 0.9rem 1.1rem;
  border-radius: 0.7rem;
  border: none;
  font-size: 1.1rem;
  background: #232526;
  color: #fff;
  box-shadow: 0 2px 8px #00aaff22;
  outline: none;
  min-height: 120px;
  resize: vertical;
  transition: box-shadow 0.2s;
  &:focus {
    box-shadow: 0 4px 16px #00aaff55;
    background: #232536;
  }
`;

const SubmitButton = styled.button`
  background: linear-gradient(90deg, #00c6ff 0%, #232526 100%);
  color: #fff;
  font-size: 1.2rem;
  font-weight: 700;
  border: none;
  border-radius: 0.7rem;
  padding: 0.9rem 1.1rem;
  margin-top: 0.5rem;
  box-shadow: 0 2px 8px #00aaff33;
  cursor: pointer;
  transition: background 0.2s, box-shadow 0.2s, transform 0.2s;
  &:hover, &:focus {
    background: linear-gradient(90deg, #232526 0%, #00c6ff 100%);
    box-shadow: 0 4px 24px #00aaff55;
    transform: scale(1.04);
    outline: none;
  }
`;

// 3D Realistic Envelope Animation with Opening/Closing Flap
function Envelope3D() {
  const group = useRef<any>(null);
  const flap = useRef<any>(null);
  const [open, setOpen] = useState(false);
  // For smooth animation
  const flapTarget = open ? -Math.PI / 1.7 : -Math.PI / 3.1;
  useFrame(() => {
    if (flap.current) {
      flap.current.rotation.x += (flapTarget - flap.current.rotation.x) * 0.13;
    }
    if (group.current) {
      group.current.rotation.y += 0.003;
    }
  });
  // Touch support for mobile
  const handleToggle = () => setOpen((o) => !o);
  return (
    <Float speed={1.2} rotationIntensity={0.5} floatIntensity={1.2}>
      <group ref={group}
        onPointerOver={() => setOpen(true)}
        onPointerOut={() => setOpen(false)}
        onClick={handleToggle}
      >
        {/* Envelope base (body) */}
        <mesh castShadow receiveShadow position={[0, -0.1, 0]}>
          <boxGeometry args={[2.8, 1.7, 0.18]} />
          <meshStandardMaterial color="#fff" metalness={0.2} roughness={0.18} />
        </mesh>
        {/* Envelope colored border */}
        <mesh position={[0, -0.1, 0.1]}>
          <boxGeometry args={[2.82, 1.72, 0.02]} />
          <meshStandardMaterial color="#00c6ff" metalness={0.7} roughness={0.18} />
        </mesh>
        {/* Envelope flap (slanted, colored, animated) */}
        <mesh
          ref={flap}
          position={[0, 0.85, 0.09]}
          rotation={[-Math.PI / 3.1, 0, 0]}
        >
          <coneGeometry args={[1.4, 0.9, 4]} />
          <meshStandardMaterial color="#00c6ff" metalness={0.5} roughness={0.18} />
        </mesh>
        {/* Letter inside envelope */}
        <mesh position={[0, 0.15, 0.13]}>
          <boxGeometry args={[1.7, 1.1, 0.04]} />
          <meshStandardMaterial color="#f5f5f5" metalness={0.1} roughness={0.3} />
        </mesh>
        {/* Letter top (visible sticking out) */}
        <mesh position={[0, 0.6, 0.13]}>
          <boxGeometry args={[1.2, 0.3, 0.04]} />
          <meshStandardMaterial color="#fff" metalness={0.1} roughness={0.3} />
        </mesh>
        {/* Envelope shadow */}
        <mesh position={[0, -1.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.5, 32]} />
          <meshStandardMaterial color="#00c6ff" transparent opacity={0.13} />
        </mesh>
      </group>
    </Float>
  );
}

const Envelope3DBox = styled.div`
  width: 420px;
  height: 340px;
  margin: 0 auto 1.5rem auto;
  @media (max-width: 900px) {
    width: 320px;
    height: 220px;
  }
  @media (max-width: 600px) {
    width: 98vw;
    height: 160px;
    min-width: 0;
  }
`;

const ContactUs: React.FC = () => (
  <ContactSection>
    <ContactContainer>
      <FormBox>
        <Title>Contact Us</Title>
        <StyledForm onSubmit={e => { e.preventDefault(); alert('Message sent! (demo)'); }}>
          <Input type="text" name="name" placeholder="Your Name" required autoComplete="name" />
          <Input type="email" name="email" placeholder="Your Email" required autoComplete="email" />
          <TextArea name="message" placeholder="Your Message" required />
          <SubmitButton type="submit">Send Message</SubmitButton>
        </StyledForm>
      </FormBox>
      <Envelope3DBox>
        <Canvas shadows camera={{ position: [0, 0, 6], fov: 50 }}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
          <Envelope3D />
          <Environment preset="city" />
        </Canvas>
      </Envelope3DBox>
    </ContactContainer>
  </ContactSection>
);

export default ContactUs; 