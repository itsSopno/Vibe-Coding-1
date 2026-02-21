import React, { useState, useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import LandingCover from './components/LandingCover';
import Navbar from './components/Navbar';
import ChapterSection from './components/ChapterSection';
import EngineeringHub from './components/EngineeringHub';
import CockpitView from './components/CockpitView';
import HistoryTimeline from './components/HistoryTimeline';
import RaceGallery from './components/RaceGallery';
import Footer from './components/Footer';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loading, setLoading] = useState(true);
  const [enteredGrid, setEnteredGrid] = useState(false);
  const containerRef = useRef(null);

  const handleEnterGrid = () => {
    setEnteredGrid(true);
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
  };

  useEffect(() => {
    if (!enteredGrid) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    lenis.on('scroll', ScrollTrigger.update);

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [enteredGrid]);

  return (
    <main ref={containerRef} className="bg-black text-white selection:bg-white selection:text-black overflow-x-hidden min-h-screen">
      {/* Awwwards Elite Base */}
      <div className="bg-grain" />
      <CustomCursor />

      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {!enteredGrid && !loading && <LandingCover onEnter={handleEnterGrid} />}

      <div className={`relative ${enteredGrid ? 'opacity-100' : 'opacity-0'} transition-opacity duration-1000`}>
        <Navbar />

        <div className="flex flex-col w-full overflow-hidden">
          <div id="chapters" className="w-full"><ChapterSection /></div>
          <div id="history" className="w-full"><HistoryTimeline /></div>
          <div id="engineering" className="w-full"><EngineeringHub /></div>
          <div id="cockpit" className="w-full"><CockpitView /></div>
          <div id="gallery" className="w-full"><RaceGallery /></div>
          <div id="finish" className="w-full h-screen"><Footer /></div>
        </div>

        {/* Global Noise Overlay */}
        <div className="fixed inset-0 pointer-events-none z-[800] opacity-[0.03] bg-[url('https://grain-y.com/assets/grain.png')]" />

        <svg className="hidden">
          <filter id="heat-filter">
            <feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="2" seed="2">
              <animate attributeName="seed" from="1" to="100" dur="10s" repeatCount="indefinite" />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" scale="5" />
          </filter>
        </svg>
      </div>
    </main>
  );
}

export default App;
