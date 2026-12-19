import React, { useState, useCallback } from 'react';
import IntroScreen from './components/IntroScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OurStory from './components/OurStory';
import VisionMission from './components/VisionMission';
import PortalCards from './components/PortalCards';
import Contact from './components/Contact';
import Footer from './components/Footer';
import OfflineNotice from './components/OfflineNotice';

const INTRO_KEY = 'kanchi_intro_shown';

export default function App() {
  const [showIntro, setShowIntro] = useState(() => !sessionStorage.getItem(INTRO_KEY));
  const [visible, setVisible] = useState(false);

  const handleIntroFinish = useCallback(() => {
    sessionStorage.setItem(INTRO_KEY, '1');
    setVisible(true);
    setTimeout(() => setShowIntro(false), 600);
  }, []);

  if (showIntro) {
    return (
      <>
        <IntroScreen onFinish={handleIntroFinish} />
        <div style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.6s ease', pointerEvents: visible ? 'auto' : 'none' }}>
          <MainApp />
        </div>
      </>
    );
  }

  return <MainApp />;
}

function MainApp() {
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
