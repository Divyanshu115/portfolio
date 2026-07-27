import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeAccent, NavSection } from './types/portfolio';
import { THEMES } from './data/portfolioData';
import { BackgroundGlow } from './components/BackgroundGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { EducationCertifications } from './components/EducationCertifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [currentTheme, setCurrentTheme] = useState<ThemeAccent>('cyan');
  const [activeSection, setActiveSection] = useState<NavSection>('hero');

  useEffect(() => {
    const themeConfig = THEMES.find((t) => t.name === currentTheme) || THEMES[0];
    const root = document.documentElement;
    root.style.setProperty('--accent-color', themeConfig.colorHex);
    root.style.setProperty('--accent-rgb', themeConfig.rgb);
    root.style.setProperty('--accent-glow', `rgba(${themeConfig.rgb}, 0.25)`);
    root.style.setProperty('--accent-border', `rgba(${themeConfig.rgb}, 0.4)`);
  }, [currentTheme]);

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 selection:bg-[var(--accent-glow)] selection:text-white flex flex-col justify-between overflow-x-hidden">
      {/* Dynamic Background Glows */}
      <BackgroundGlow />

      {/* Header & Navigation */}
      <Navbar
        currentTheme={currentTheme}
        onSelectTheme={setCurrentTheme}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      {/* Main Single-View Section Wrapper */}
      <main className="relative z-10 pt-24 pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 15, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.99 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="w-full"
          >
            {activeSection === 'hero' && <Hero onNavigate={setActiveSection} />}
            {activeSection === 'about' && <About />}
            {activeSection === 'skills' && <Skills />}
            {activeSection === 'projects' && <Projects />}
            {activeSection === 'experience' && <Experience />}
            {activeSection === 'education' && <EducationCertifications />}
            {activeSection === 'contact' && <Contact />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />
    </div>
  );
};

export default App;
