import React from 'react';
import { motion } from 'framer-motion';
import { HERO_DATA } from '../data/portfolioData';
import { NavSection } from '../types/portfolio';
import { Github, Linkedin, Mail, ArrowRight, Download, Sparkles, Terminal, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onNavigate: (section: NavSection) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section id="hero" className="relative py-6 sm:py-10 flex items-center justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col text-left"
          >
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold w-fit mb-6 shadow-sm backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {HERO_DATA.availability}
            </div>

            {/* Dynamic Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-3 leading-[1.1]">
              Hi, I'm <span className="text-accent-gradient">{HERO_DATA.name}</span> 👋
            </h1>

            {/* Role Badge */}
            <div className="inline-flex items-center gap-2 text-base sm:text-lg font-bold text-[var(--accent-color)] mb-4">
              <Sparkles className="w-5 h-5 text-[var(--accent-color)]" />
              <span>Software Development Engineer</span>
              <span className="text-slate-500 font-normal">| AI Enthusiast</span>
            </div>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 mb-8 max-w-2xl font-normal leading-relaxed">
              {HERO_DATA.subtitles[0]}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm text-slate-950 bg-[var(--accent-color)] hover:brightness-110 shadow-lg shadow-[var(--accent-glow)] transition-all hover:scale-105 active:scale-95 group cursor-pointer"
              >
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                Get in Touch
              </button>

              <button
                onClick={() => onNavigate('education')}
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl font-medium text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-[var(--accent-color)]" />
                Resume / Profile
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-4 border-t border-slate-800/80">
              <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Connect:</span>
              <div className="flex items-center gap-3">
                <a
                  href={HERO_DATA.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-[var(--accent-color)] hover:border-[var(--accent-border)] hover:bg-slate-800 transition-all hover:scale-110"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={HERO_DATA.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-[var(--accent-color)] hover:border-[var(--accent-border)] hover:bg-slate-800 transition-all hover:scale-110"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${HERO_DATA.socials.email}`}
                  className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-[var(--accent-color)] hover:border-[var(--accent-border)] hover:bg-slate-800 transition-all hover:scale-110"
                  aria-label="Send Email"
                  title={HERO_DATA.socials.email}
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Visual Code Mockup Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Glowing Backdrop */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--accent-color)] to-indigo-600 rounded-3xl opacity-20 blur-2xl transform rotate-3 scale-95" />

            <div className="relative rounded-2xl glass-panel p-5 border border-slate-800 shadow-2xl overflow-hidden">
              {/* Window Controls */}
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                  <Terminal className="w-3.5 h-3.5 text-[var(--accent-color)]" />
                  <span>sde_profile.ts</span>
                </div>
                <div className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[var(--accent-color)]" />
                </div>
              </div>

              {/* Code Snippet Display */}
              <pre className="text-xs sm:text-sm font-mono text-slate-300 overflow-x-auto p-2 leading-relaxed">
                <code>
                  <span className="text-indigo-400">interface</span> <span className="text-yellow-300">SDE</span> &#123;{'\n'}
                  {'  '}<span className="text-cyan-300">name</span>: <span className="text-emerald-300">"{HERO_DATA.name}"</span>;{'\n'}
                  {'  '}<span className="text-cyan-300">role</span>: <span className="text-emerald-300">"Software Development Engineer"</span>;{'\n'}
                  {'  '}<span className="text-cyan-300">education</span>: <span className="text-emerald-300">"Chitkara University (B.E. CSE)"</span>;{'\n'}
                  {'  '}<span className="text-cyan-300">languages</span>: [<span className="text-emerald-300">"Python"</span>, <span className="text-emerald-300">"Java"</span>, <span className="text-emerald-300">"Node.js"</span>, <span className="text-emerald-300">"C"</span>];{'\n'}
                  {'  '}<span className="text-cyan-300">internships</span>: [<span className="text-emerald-300">"Infosys Springboard AI"</span>, <span className="text-emerald-300">"Cisco"</span>];{'\n'}
                  {'  '}<span className="text-cyan-300">keyProjects</span>: [<span className="text-emerald-300">"MindVault"</span>, <span className="text-emerald-300">"MelodAI"</span>, <span className="text-emerald-300">"IoT Curtain"</span>];{'\n'}
                  &#125;{'\n\n'}
                  <span className="text-indigo-400">const</span> <span className="text-blue-400">divyanshu</span>: <span className="text-yellow-300">SDE</span> = &#123;{'\n'}
                  {'  '}<span className="text-cyan-300">passionateAbout</span>: <span className="text-emerald-300">"Backend, AI & System Design"</span>,{'\n'}
                  {'  '}<span className="text-cyan-300">performanceGain</span>: <span className="text-emerald-300">"60-80% Optimization"</span>,{'\n'}
                  &#125;;
                </code>
              </pre>

              {/* Status Floating Pill */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Chitkara University (B.E. CSE)
                </span>
                <span className="text-[var(--accent-color)] font-medium">SDE 2026</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
