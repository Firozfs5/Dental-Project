import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Showcase from './components/Showcase';
import AboutDoctor from './components/AboutDoctor';
import Treatments from './components/Treatments';
import Reviews from './components/Reviews';
import Location from './components/Location';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BeforeAfterGallery from './components/BeforeAfterGallery';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-accent bg-secondary">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Showcase />
        <AboutDoctor />
        <Treatments />
        <BeforeAfterGallery />
        <Reviews />
        <Location />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
