import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILLS } from '../data/portfolioData';
import { 
  Code2, Layout, Server, Wrench, Atom, Layers, FileCode, Palette, Zap, 
  Cpu, HardDrive, Database, Network, GitBranch, Box, Cloud, Globe, CheckCircle, Sparkles, Lock
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Atom: <Atom className="w-4 h-4 text-cyan-400" />,
  Layers: <Layers className="w-4 h-4 text-white" />,
  FileCode: <FileCode className="w-4 h-4 text-blue-400" />,
  Palette: <Palette className="w-4 h-4 text-cyan-300" />,
  Zap: <Zap className="w-4 h-4 text-yellow-400" />,
  Cpu: <Cpu className="w-4 h-4 text-indigo-400" />,
  Server: <Server className="w-4 h-4 text-emerald-400" />,
  Code: <Code2 className="w-4 h-4 text-green-400" />,
  Database: <Database className="w-4 h-4 text-blue-500" />,
  HardDrive: <HardDrive className="w-4 h-4 text-emerald-500" />,
  Network: <Network className="w-4 h-4 text-purple-400" />,
  GitBranch: <GitBranch className="w-4 h-4 text-orange-500" />,
  Box: <Box className="w-4 h-4 text-sky-400" />,
  Cloud: <Cloud className="w-4 h-4 text-amber-400" />,
  Globe: <Globe className="w-4 h-4 text-teal-300" />,
  CheckCircle: <CheckCircle className="w-4 h-4 text-green-400" />,
  Sparkles: <Sparkles className="w-4 h-4 text-amber-300" />,
  Lock: <Lock className="w-4 h-4 text-rose-400" />
};

type Category = 'All' | 'Languages & Core' | 'Frontend & Web' | 'Backend & DB' | 'AI, IoT & Tools';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const categories: { label: Category; icon: React.ReactNode }[] = [
    { label: 'All', icon: <Code2 className="w-4 h-4" /> },
    { label: 'Languages & Core', icon: <FileCode className="w-4 h-4" /> },
    { label: 'Frontend & Web', icon: <Layout className="w-4 h-4" /> },
    { label: 'Backend & DB', icon: <Server className="w-4 h-4" /> },
    { label: 'AI, IoT & Tools', icon: <Wrench className="w-4 h-4" /> }
  ];

  const filteredSkills = activeCategory === 'All' 
    ? SKILLS 
    : SKILLS.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="py-20 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-[var(--accent-color)] mb-3">
            <Code2 className="w-3.5 h-3.5" />
            Technical Expertise
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills & Technologies
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mt-3">
            Core programming languages, full-stack frameworks, database management, and AI/IoT integrations.
          </p>
          <div className="w-16 h-1 bg-[var(--accent-color)] rounded-full mt-4" />
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => setActiveCategory(cat.label)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                activeCategory === cat.label
                  ? 'bg-[var(--accent-color)] text-slate-950 shadow-md shadow-[var(--accent-glow)] scale-105'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence>
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass-panel glass-panel-hover p-4 rounded-2xl border border-slate-800/80 flex flex-col justify-between group"
              >
                <div>
                  {/* Skill Header */}
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 group-hover:border-[var(--accent-border)] transition-colors">
                      {iconMap[skill.iconName] || <Code2 className="w-4 h-4 text-cyan-400" />}
                    </div>
                    <span className="font-bold text-sm text-slate-100 group-hover:text-[var(--accent-color)] transition-colors">
                      {skill.name}
                    </span>
                  </div>

                  {/* Skill Description */}
                  {skill.description && (
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {skill.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
