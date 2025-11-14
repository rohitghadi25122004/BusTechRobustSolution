import React from 'react';
import styled from 'styled-components';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero3D from './components/Hero3D';
// import Live3DBackground from './components/Live3DBackground';
import CurvedCursor from './components/Dynamic3DCursor';
import HeroSubcategories from './components/HeroSubcategories';
import ContactUs from './components/ContactUs';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
// import Scales3DGrid from './components/Scales3DGrid';
// import 3D content here in the next step

const Main = styled.main`
  min-height: 100vh;
  padding-top: 6rem;
  padding-bottom: 4rem;
  background: linear-gradient(120deg, #232526 0%, #2c5364 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  @media (max-width: 900px) {
    padding-top: 4.5rem;
    padding-bottom: 2.5rem;
  }
  @media (max-width: 600px) {
    padding-top: 3.2rem;
    padding-bottom: 1.2rem;
  }
`;

function HomePage() {
  return (
      <Main>
        {/* Hero Section with 3D Earth */}
      <section className="hero-section">
        <h1
          style={{
            color: '#fff',
            fontSize: 'clamp(1.3rem, 5vw, 3rem)',
            marginBottom: '1rem',
            fontWeight: 700,
            textAlign: 'center',
            fontFamily: 'inherit',
            lineHeight: 1.1,
            maxWidth: '98vw',
            overflowWrap: 'break-word',
            wordBreak: 'break-word',
          }}
        >
          Welcome to BusTechRobustSolution
        </h1>
        <p
          style={{
            color: '#fff',
            fontSize: 'clamp(1rem, 3.5vw, 1.5rem)',
            maxWidth: '98vw',
            width: '100%',
            textAlign: 'center',
            marginBottom: '2.5rem',
            fontFamily: 'inherit',
            boxSizing: 'border-box',
            overflowWrap: 'break-word',
            wordBreak: 'break-word',
          }}
        >
            We provide advanced technology solutions with robust 3D web experiences for your business.
          </p>
        <div className="hero-3d">
            <Hero3D />
          </div>
        </section>
        {/* Subcategories Section */}
      <section className="subcategories-section">
          <HeroSubcategories />
        </section>
      </Main>
  );
}

function App() {
  return (
    <Router>
      {/* <Live3DBackground /> */}
      <CurvedCursor />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
