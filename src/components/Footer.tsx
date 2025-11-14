import React from 'react';
import styled from 'styled-components';
import { BsFacebook, BsTwitter, BsInstagram, BsLinkedin } from 'react-icons/bs';

const FooterContainer = styled.footer`
  width: 100vw;
  background: linear-gradient(90deg, #232526, #414345);
  color: #fff;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  padding: 2.5rem 4vw 2rem 4vw;
  box-sizing: border-box;
  box-shadow: 0 -2px 16px rgba(0,0,0,0.18);
  position: relative;
  z-index: 1000;
  min-height: 220px;
  @media (max-width: 900px) {
    flex-direction: column;
    gap: 2rem;
    padding: 2rem 2vw;
  }
  @media (max-width: 600px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 1.2rem 1vw 1.2rem 1vw;
    gap: 1.5rem;
  }
`;

const FooterSection = styled.div`
  flex: 1 1 0;
  min-width: 220px;
  margin: 0 2vw;
  @media (max-width: 900px) {
    margin: 0;
  }
  @media (max-width: 600px) {
    min-width: 0;
    width: 100%;
    margin: 0;
    padding: 0.5rem 0;
  }
`;

const Aura = styled.span`
  position: relative;
  display: inline-block;
  z-index: 1;
  &::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 140%;
    height: 80%;
    border-radius: 50%;
    background: radial-gradient(circle, #00c6ff55 0%, #00c6ff22 60%, transparent 100%);
    filter: blur(8px);
    opacity: 0.7;
    z-index: -1;
    animation: auraPulse 2.2s infinite alternate cubic-bezier(.25,.8,.25,1);
  }

  @keyframes auraPulse {
    0% { opacity: 0.7; filter: blur(8px); }
    100% { opacity: 1; filter: blur(16px); }
  }
`;

const FooterTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 1.1rem;
  letter-spacing: 1px;
  position: relative;
  display: inline-block;
  @media (max-width: 600px) {
    font-size: 1.1rem;
    margin-bottom: 0.7rem;
  }
`;

const QuickLinks = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  li {
    margin-bottom: 0.7rem;
    a {
      color: #fff;
      text-decoration: none;
      transition: color 0.2s;
      &:hover {
        color: #00c6ff;
      }
      @media (max-width: 600px) {
        font-size: 1rem;
        padding: 0.2rem 0.5rem;
      }
    }
  }
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 1.5rem;
  margin-top: 0.5rem;
  @media (max-width: 600px) {
    justify-content: center;
    gap: 1rem;
    margin-top: 0.7rem;
  }
`;

const IconWrapper = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: #fff;
  background: linear-gradient(145deg, #232526 60%, #00c6ff 100%);
  border-radius: 50%;
  width: 48px;
  height: 48px;
  box-shadow: 0 4px 16px rgba(0,198,255,0.18), 0 1.5px 4px rgba(0,0,0,0.12);
  transition: transform 0.3s cubic-bezier(.25,1.5,.5,1), box-shadow 0.3s, background 0.3s;
  perspective: 400px;
  will-change: transform;
  &:hover {
    transform: rotateY(20deg) scale(1.15) translateY(-6px);
    box-shadow: 0 8px 32px rgba(0,198,255,0.28), 0 2px 8px rgba(0,0,0,0.18);
    background: linear-gradient(145deg, #00c6ff 60%, #232526 100%);
  }
  @media (max-width: 600px) {
    width: 38px;
    height: 38px;
    font-size: 1.3rem;
  }
`;

const Footer: React.FC = () => (
  <FooterContainer>
    <FooterSection>
      <FooterTitle><Aura />About Robust Solution</FooterTitle>
      <p>
        Robust Solution is dedicated to delivering innovative, reliable, and scalable tech solutions. Our mission is to empower businesses with cutting-edge technology and exceptional service.
      </p>
    </FooterSection>
    <FooterSection>
      <FooterTitle><Aura />Quick Links</FooterTitle>
      <QuickLinks>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#contact">Contact</a></li>
      </QuickLinks>
    </FooterSection>
    <FooterSection>
      <FooterTitle><Aura />Connect with Us</FooterTitle>
      <SocialIcons>
        <IconWrapper href="https://facebook.com" target="_blank" rel="noopener noreferrer"><BsFacebook /></IconWrapper>
        <IconWrapper href="https://twitter.com" target="_blank" rel="noopener noreferrer"><BsTwitter /></IconWrapper>
        <IconWrapper href="https://instagram.com" target="_blank" rel="noopener noreferrer"><BsInstagram /></IconWrapper>
        <IconWrapper href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><BsLinkedin /></IconWrapper>
      </SocialIcons>
    </FooterSection>
  </FooterContainer>
);

export default Footer; 