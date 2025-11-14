import React, { useEffect, useState } from 'react';
import Player from 'lottie-react';
import styled from 'styled-components';
import welcomeAnimation from '../Animation - 1749396999526.json';

const Overlay = styled.div<{ visible: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: linear-gradient(120deg, #232526 0%, #2c5364 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 20000;
  opacity: ${({ visible }) => (visible ? 1 : 0)};
  pointer-events: ${({ visible }) => (visible ? 'auto' : 'none')};
  transition: opacity 0.7s cubic-bezier(.25,.8,.25,1);
`;

const Message = styled.div`
  color: #fff;
  font-size: 2rem;
  font-weight: 700;
  margin-top: 2rem;
  text-align: center;
  text-shadow: 0 2px 16px #23252699;
`;

const WelcomeOverlay: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 700); // match fade duration
    }, 2500);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <Overlay visible={visible}>
      <Player
        autoplay
        loop={false}
        animationData={welcomeAnimation}
        style={{ width: 260, height: 260 }}
      />
      <Message>
        Welcome to <br />
        <span style={{ color: '#00aaff' }}>BusTech Robust Solution Consultancy Firm!</span>
      </Message>
    </Overlay>
  );
};

export default WelcomeOverlay; 