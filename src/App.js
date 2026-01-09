import React from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Smooth scroll indicator */}
      <motion.div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-blue-600 to-gray-900 z-50"
        style={{ width: '0%' }}
        animate={{ width: `${(window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100}%` }}
        transition={{ duration: 0.1 }}
      />
      
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;