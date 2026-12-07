import { useEffect } from 'react';
import AOS from 'aos';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GearboxTypes from './components/GearboxTypes';
import RepairProcess from './components/RepairProcess';
import Symptoms from './components/Symptoms';
import CostAndBrands from './components/CostAndBrands';

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 50,
    });
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <GearboxTypes />
        <RepairProcess />
        <Symptoms />
        <CostAndBrands />
      </main>
    </>
  );
}