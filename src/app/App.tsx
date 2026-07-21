import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { IntroScreen } from './components/IntroScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SkillTicker } from './components/SkillTicker';
import { BentoAbout } from './components/BentoAbout';
import { Stats } from './components/Stats';
import { Timeline } from './components/Timeline';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const GRAIN_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Global film grain */}
      <div
        className="fixed inset-0 pointer-events-none z-[9998] opacity-[0.032]"
        style={{ backgroundImage: GRAIN_SVG, backgroundSize: '180px 180px' }}
        aria-hidden="true"
      />

      {/* Intro screen — terminal boot, sits above everything */}
      <AnimatePresence>
        {showIntro && (
          <IntroScreen onEnter={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      {/* Portfolio */}
      <Navbar />
      <Hero />
      <SkillTicker />
      <BentoAbout />
      <Stats />
      <Timeline />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
