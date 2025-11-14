import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import styled from 'styled-components';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

const HeaderContainer = styled.header`
  width: 100vw;
  background: linear-gradient(90deg, #0f2027, #2c5364);
  color: #fff;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  padding: 1.2rem 2vw;
  box-sizing: border-box;
  box-shadow: 0 2px 8px rgba(0,0,0,0.13);
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  min-height: 64px;
  @media (max-width: 900px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 1rem 2vw;
    gap: 0.5rem;
  }
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 2.2rem;
  flex: 1 1 0;
  min-width: 0;
  max-width: 100%;
  @media (max-width: 900px) {
    gap: 1.2rem;
    margin-top: 0.7rem;
    width: 100%;
    flex-wrap: wrap;
  }
`;
