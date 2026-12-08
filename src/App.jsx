import { useEffect } from 'react';
import AOS from 'aos';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import GearboxTypes from './components/GearboxTypes';
import RepairProcess from './components/RepairProcess';
import Symptoms from './components/Symptoms';
import CostAndBrands from './components/CostAndBrands';
import Faq from './components/Faq';
import ContactBooking from './components/ContactBooking';
import Footer from './components/Footer';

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
        <Services />
        <GearboxTypes />
        <RepairProcess />
        <Symptoms />
        <CostAndBrands />
        <Faq />
        <ContactBooking />
      </main>
      <Footer />
    </>
  );
}