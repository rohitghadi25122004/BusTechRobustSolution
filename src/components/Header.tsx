import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { Link } from 'react-router-dom';

const NAV_ITEMS = [
  // { label: 'Home', href: '#home' },
  { label: 'Services', href: '/services', isRoute: true },
  { label: 'Portfolio', href: '/portfolio', isRoute: true },
  { label: 'About', href: '/about', isRoute: true },
  { label: 'Contact', href: '/contact', isRoute: true },
];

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
    flex-direction: row;
    align-items: center;
    padding: 0.5rem 2vw 0.3rem 2vw;
    gap: 0.5rem;
    min-height: 48px;
  }
  @media (max-width: 600px) {
    padding: 0.3rem 1vw 0.2rem 1vw;
    min-height: 38px;
  }
`;

const Logo = styled(Link)`
  font-size: 2rem;
  font-weight: bold;
  letter-spacing: 2px;
  color: #00d8ff;
  white-space: nowrap;
  text-shadow: 0 2px 16px #00aaff33;
  text-decoration: none;
  @media (max-width: 600px) {
    font-size: 1.3rem;
  }
`;

const Spacer = styled.div`
  flex: 1 1 auto;
`;

const Nav = styled.nav<{ open: boolean }>`
  display: flex;
  align-items: center;
  gap: 2.2rem;
  flex: 1 1 0;
  min-width: 0;
  max-width: 100%;
  @media (max-width: 900px) {
    position: absolute;
    top: 100%;
    left: 0;
    width: 100vw;
    background: linear-gradient(90deg, #0f2027, #2c5364);
    flex-direction: column;
    align-items: flex-start;
    gap: 1.2rem;
    margin-top: 0;
    padding: ${({ open }) => (open ? '1.2rem 2vw 1.2rem 2vw' : '0')};
    max-height: ${({ open }) => (open ? '400px' : '0')};
    overflow: hidden;
    box-shadow: 0 4px 16px #0f202733;
    transition: max-height 0.35s cubic-bezier(.25,.8,.25,1), padding 0.25s;
    z-index: 1200;
  }
`;

const pop3D = keyframes`
  0% { transform: perspective(300px) rotateY(0deg) scale(1); box-shadow: none; }
  60% { transform: perspective(300px) rotateY(18deg) scale(1.18); box-shadow: 0 4px 24px #00aaff55; }
  100% { transform: perspective(300px) rotateY(0deg) scale(1); box-shadow: none; }
`;

const NavLink = styled.a`
  color: #fff;
  text-decoration: none;
  font-size: 1.15rem;
  font-weight: 600;
  position: relative;
  perspective: 300px;
  transition: color 0.2s;
  white-space: nowrap;
  padding: 0.2rem 0.7rem;
  border-radius: 0.5rem;
  &:hover, &:focus {
    color: #00d8ff;
    animation: ${pop3D} 0.6s cubic-bezier(.25,.8,.25,1);
    background: linear-gradient(90deg, #1a2a3a 0%, #00aaff 100%);
    box-shadow: 0 4px 24px #00aaff33;
    outline: none;
  }
  @media (max-width: 600px) {
    font-size: 1rem;
    padding: 0.2rem 0.5rem;
  }
`;

const Hamburger = styled.button`
  display: none;
  @media (max-width: 900px) {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 38px;
    height: 38px;
    background: none;
    border: none;
    cursor: pointer;
    z-index: 1300;
    margin-left: 0.5rem;
    position: relative;
    span {
      display: block;
      width: 26px;
      height: 4px;
      margin: 3px 0;
      background: #00d8ff;
      border-radius: 2px;
      transition: 0.3s;
      position: relative;
    }
  }
`;

const SearchBox = styled.form`
  display: flex;
  align-items: center;
  margin-left: 2rem;
  @media (max-width: 900px) {
    width: 100%;
    margin: 0.3rem 0 0 0;
    justify-content: flex-start;
  }
`;

const SearchInput = styled.input`
  padding: 0.4rem 0.8rem;
  border-radius: 1.2rem;
  border: none;
  font-size: 1rem;
  background: #232526;
  color: #fff;
  box-shadow: 0 2px 8px #00aaff22;
  outline: none;
  transition: box-shadow 0.2s;
  width: 140px;
  max-width: 100vw;
  &:focus {
    box-shadow: 0 4px 16px #00aaff55;
    background: #232536;
  }
  @media (max-width: 900px) {
    width: 100%;
    font-size: 0.95rem;
    padding: 0.35rem 0.7rem;
  }
`;

const SearchButton = styled.button`
  background: linear-gradient(90deg, #00c6ff 0%, #232526 100%);
  color: #fff;
  font-size: 1.05rem;
  font-weight: 600;
  border: none;
  border-radius: 1.2rem;
  padding: 0.4rem 0.9rem;
  margin-left: 0.4rem;
  box-shadow: 0 2px 8px #00aaff33;
  cursor: pointer;
  transition: background 0.2s, box-shadow 0.2s, transform 0.2s;
  display: flex;
  align-items: center;
  &:hover, &:focus {
    background: linear-gradient(90deg, #232526 0%, #00c6ff 100%);
    box-shadow: 0 4px 16px #00aaff55;
    transform: scale(1.04);
    outline: none;
  }
  @media (max-width: 900px) {
    font-size: 0.95rem;
    padding: 0.35rem 0.7rem;
    width: auto;
  }
`;

const NavSearchRow = styled.div`
  display: flex;
  align-items: center;
  @media (max-width: 900px) {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
  }
`;

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  return (
    <HeaderContainer>
      <Logo to="/">BusTechRobustSolution</Logo>
      <Spacer />
      <Hamburger aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(o => !o)}>
        <span style={{ transform: open ? 'rotate(45deg) translateY(8px)' : 'none', background: '#00d8ff', position: 'relative' }} />
        <span style={{ opacity: open ? 0 : 1, background: '#00d8ff', position: 'relative' }} />
        <span style={{ transform: open ? 'rotate(-45deg) translateY(-8px)' : 'none', background: '#00d8ff', position: 'relative' }} />
      </Hamburger>
      <NavSearchRow>
        <Nav id="main-nav" open={open} onClick={() => setOpen(false)}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.href}
              as={item.isRoute ? Link : 'a'}
              to={item.isRoute ? item.href : undefined}
              href={!item.isRoute ? item.href : undefined}
              tabIndex={0}
            >
              {item.label}
            </NavLink>
          ))}
        </Nav>
        <SearchBox role="search" aria-label="Site search" onSubmit={e => e.preventDefault()}>
          <SearchInput type="search" placeholder="Search..." aria-label="Search" />
          <SearchButton type="submit">Search</SearchButton>
        </SearchBox>
      </NavSearchRow>
    </HeaderContainer>
  );
};

export default Header; 