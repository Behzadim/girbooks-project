import { useEffect } from 'react';
import AOS from 'aos';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 60,
    });
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
      </main>
    </>
  );
}