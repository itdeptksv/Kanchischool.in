import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OurStory from './components/OurStory';
import VisionMission from './components/VisionMission';
import PortalCards from './components/PortalCards';
import Contact from './components/Contact';
import Footer from './components/Footer';
import OfflineNotice from './components/OfflineNotice';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <OurStory />
        <VisionMission />
        <PortalCards />
        <Contact />
      </main>
      <Footer />
      <OfflineNotice />

      <style>{`
        .app { min-height: 100vh; display: flex; flex-direction: column; background: #e8edf5; }
        main { flex: 1; }
      `}</style>
    </div>
  );
}
