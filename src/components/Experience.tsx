import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCES } from '../data/portfolioData';
import { Briefcase, MapPin, CheckCircle2 } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 relative bg-slate-950/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-[var(--accent-color)] mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            Career Path
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Work Experience
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mt-3">
            My professional journey and track record of building production systems and collaborating with high-performing engineering teams.
          </p>
          <div className="w-16 h-1 bg-[var(--accent-color)] rounded-full mt-4" />
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-slate-800/80 ml-4 sm:ml-32 space-y-12">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-6 sm:pl-10"
            >
              {/* Timeline Connector Dot */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-[var(--accent-color)] shadow-md shadow-[var(--accent-glow)]" />

              {/* Date pill on left for desktop */}
              <div className="hidden sm:block absolute -left-36 top-1 text-right w-28">
                <span className="text-xs font-mono font-bold text-[var(--accent-color)] px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800">
                  {exp.period}
                </span>
              </div>

              {/* Experience Card */}
              <div className="glass-panel glass-panel-hover p-6 rounded-3xl border border-slate-800/80">
                {/* Header Mobile Date & Company Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <span className="sm:hidden inline-block text-xs font-mono font-bold text-[var(--accent-color)] mb-1">
                      {exp.period}
                    </span>
                    <h3 className="text-lg font-bold text-white">
                      {exp.role} <span className="text-[var(--accent-color)]">@ {exp.company}</span>
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      {exp.location}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-semibold text-slate-300">
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Achievements Bullet Points */}
                <div className="space-y-2.5 mb-5">
                  {exp.achievements.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[var(--accent-color)] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/60">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-[11px] text-slate-400 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
