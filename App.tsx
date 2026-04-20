import React from 'react';
import CanvasBackground from './components/CanvasBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClientsMarquee from './components/ClientsMarquee';
import Services from './components/Services';
import Comparison from './components/Comparison';
import About from './components/About';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-obsidian min-h-screen text-white selection:bg-electricBlue selection:text-white overflow-hidden">
      <CanvasBackground />
      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <ClientsMarquee />
        <Services />
        <Comparison />
        <About />
      </main>
      
      <Footer />
    </div>
  );
};

export default App;