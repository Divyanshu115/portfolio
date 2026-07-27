import React from 'react';
import { HERO_DATA } from '../data/portfolioData';
import { NavSection } from '../types/portfolio';
import { ArrowUp, Github, Linkedin, Code2, Heart } from 'lucide-react';

interface FooterProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
}

export const Footer: React.FC<FooterProps> = ({ activeSection, onSelectSection }) => {
  const navLinks: { name: string; id: NavSection }[] = [
    { name: 'Home', id: 'hero' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Experience', id: 'experience' },
    { name: 'Education', id: 'education' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (section: NavSection) => {
    onSelectSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-900 bg-slate-950/80 backdrop-blur-md pt-8 pb-6 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-900">
          
          {/* Brand Info */}
          <button
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-3 text-left cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-[var(--accent-color)]">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-white text-base">Divyanshu<span className="text-[var(--accent-color)]">.dev</span></span>
              <p className="text-slate-400 text-xs">Full-Stack Engineer & AI Enthusiast</p>
            </div>
          </button>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-400">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`transition-colors cursor-pointer ${
                  activeSection === link.id ? 'text-[var(--accent-color)] font-bold' : 'hover:text-white'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Social Icons & Back to Home */}
          <div className="flex items-center gap-3">
            <a href={HERO_DATA.socials.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors">
              <Github className="w-4 h-4" />
            </a>
            <a href={HERO_DATA.socials.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
            
            {/* Home / Top button */}
            <button
              onClick={() => handleNavClick('hero')}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-[var(--accent-color)] hover:bg-slate-800 hover:border-[var(--accent-border)] transition-all hover:scale-110 ml-2 cursor-pointer"
              title="Return to Home"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <span>&copy; {new Date().getFullYear()} Divyanshu. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Designed & Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> using React & Tailwind CSS
          </span>
        </div>

      </div>
    </footer>
  );
};
