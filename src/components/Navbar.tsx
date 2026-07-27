import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code2, ArrowUpRight } from 'lucide-react';
import { ThemeSelector } from './ThemeSelector';
import { ThemeAccent, NavSection } from '../types/portfolio';

interface NavbarProps {
  currentTheme: ThemeAccent;
  onSelectTheme: (theme: ThemeAccent) => void;
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
}

const navLinks: { name: string; id: NavSection }[] = [
  { name: 'Home', id: 'hero' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Experience', id: 'experience' },
  { name: 'Education', id: 'education' },
  { name: 'Contact', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentTheme,
  onSelectTheme,
  activeSection,
  onSelectSection
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: NavSection) => {
    onSelectSection(sectionId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/85 backdrop-blur-xl border-b border-slate-800/80 shadow-lg shadow-black/20">
      <nav className="px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <button
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-2 group text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-[var(--accent-color)] group-hover:border-[var(--accent-border)] transition-all group-hover:scale-105">
              <Code2 className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight text-white group-hover:text-[var(--accent-color)] transition-colors">
                Divyanshu<span className="text-[var(--accent-color)]">.dev</span>
              </span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-full border border-slate-800/90 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all relative cursor-pointer ${
                    isActive
                      ? 'text-slate-950 bg-[var(--accent-color)] shadow-md shadow-[var(--accent-glow)]'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
          </div>

          {/* Right Action Area */}
          <div className="flex items-center gap-3">
            <ThemeSelector currentTheme={currentTheme} onSelectTheme={onSelectTheme} />

            <button
              onClick={() => handleNavClick('contact')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-slate-950 bg-[var(--accent-color)] hover:brightness-110 shadow-md shadow-[var(--accent-glow)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              Hire Me
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-950/98 backdrop-blur-2xl border-b border-slate-800 px-6 py-6"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`font-semibold text-base py-2.5 px-4 rounded-xl transition-all flex items-center justify-between border cursor-pointer ${
                      isActive
                        ? 'bg-[var(--accent-color)] text-slate-950 border-[var(--accent-color)] font-bold'
                        : 'text-slate-300 hover:text-white bg-slate-900/60 border-slate-800'
                    }`}
                  >
                    {link.name}
                    <ArrowUpRight className="w-4 h-4 opacity-70" />
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
