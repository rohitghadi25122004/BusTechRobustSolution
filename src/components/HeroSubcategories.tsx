import React from 'react';
import styled from 'styled-components';

const SUBCATEGORIES = [
  'Portfolio Website',
  'Digital Marketing',
  'Social Media Handling',
  'Tax Management',
  'Driving Licence',
  'App Development',
  'Game Development',
  'Graphic Designing',
];

const SubcategoriesSection = styled.section`
  width: 100%;
  max-width: 1100px;
  margin: 0 auto 2rem auto;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(180px, 1fr));
  grid-template-rows: repeat(2, 1fr);
  gap: 2.5rem 2rem;
  width: 100%;
  margin-top: 2.5rem;
  justify-items: center;
  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(180px, 1fr));
    grid-template-rows: repeat(4, 1fr);
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    grid-template-rows: none;
    gap: 1.5rem;
  }
`;

const Card = styled.div`
  background: linear-gradient(120deg, #232526 0%, #2c5364 100%);
  border-radius: 1.5rem;
  box-shadow: 0 4px 24px rgba(0,0,0,0.18);
  color: #fff;
  font-size: 1.25rem;
  font-weight: 600;
  padding: 2.5rem 1.5rem;
  text-align: center;
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(.25,.8,.25,1), box-shadow 0.35s, filter 0.35s;
  will-change: transform, box-shadow, filter;
  outline: none;
  border: none;
  position: relative;
  z-index: 1;
  perspective: 600px;
  &:hover, &:focus {
    transform: scale(1.16) perspective(600px) rotateY(8deg) rotateX(4deg);
    box-shadow: 0 0 48px 12px #00aaffcc, 0 4px 32px rgba(0,0,0,0.22);
    filter: drop-shadow(0 0 24px #00aaffcc);
    background: linear-gradient(120deg, #1a2a3a 0%, #00aaff 100%);
  }
  @media (max-width: 600px) {
    width: 100%;
    font-size: 1.05rem;
    padding: 1.2rem 0.7rem;
    border-radius: 1rem;
  }
`;

const HeroSubcategories: React.FC = () => (
  <SubcategoriesSection>
    <Grid>
      {SUBCATEGORIES.map((cat) => (
        <Card key={cat} tabIndex={0}>{cat}</Card>
      ))}
    </Grid>
  </SubcategoriesSection>
);

export default HeroSubcategories; 