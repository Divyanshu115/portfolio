import React from 'react';
import { motion } from 'framer-motion';
import { ABOUT_DATA, STATS } from '../data/portfolioData';
import { UserCheck, Target, Cpu, Sparkles } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-[var(--accent-color)] mb-3">
            <UserCheck className="w-3.5 h-3.5" />
            About Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Crafting Digital Experiences That Matter
          </h2>
          <div className="w-16 h-1 bg-[var(--accent-color)] rounded-full mt-4" />
        </div>

        {/* Top Section: Bio & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Bio Text */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              Passionate Developer & Problem Solver <Sparkles className="w-5 h-5 text-[var(--accent-color)]" />
            </h3>
            <p className="text-slate-300 text-base leading-relaxed mb-6 font-normal">
              {ABOUT_DATA.bio}
            </p>
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400 text-sm italic">
              "Great software isn't just about writing code; it's about solving real human problems with simplicity, speed, and elegance."
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {STATS.map((stat, idx) => (
              <div 
                key={idx}
                className="glass-panel glass-panel-hover p-5 rounded-2xl flex flex-col justify-center items-center text-center group"
              >
                <span className="text-3xl sm:text-4xl font-extrabold text-accent-gradient mb-1 group-hover:scale-110 transition-transform">
                  {stat.value}
                </span>
                <span className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1">
                  {stat.label}
                </span>
                <span className="text-[11px] text-slate-400">
                  {stat.description}
                </span>
              </div>
            ))}
          </motion.div>

        </div>

        {/* Bottom Section: Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ABOUT_DATA.highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel glass-panel-hover p-6 rounded-2xl border border-slate-800/80 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-[var(--accent-color)] mb-4">
                  {index === 0 ? <Cpu className="w-6 h-6" /> : index === 1 ? <Target className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
