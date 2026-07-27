import React from 'react';
import { motion } from 'framer-motion';
import { EDUCATIONS, CERTIFICATIONS } from '../data/portfolioData';
import { GraduationCap, Award, CheckCircle2, BookOpen } from 'lucide-react';

export const EducationCertifications: React.FC = () => {
  return (
    <section id="education" className="py-20 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-[var(--accent-color)] mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            Background & Growth
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education & Certifications
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mt-3">
            Academic foundations in Computer Science Engineering and certified technical learning.
          </p>
          <div className="w-16 h-1 bg-[var(--accent-color)] rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Education */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-2">
              <BookOpen className="w-5 h-5 text-[var(--accent-color)]" />
              Academic Education
            </h3>

            {EDUCATIONS.map((edu, idx) => (
              <div
                key={idx}
                className="glass-panel glass-panel-hover p-6 rounded-3xl border border-slate-800/80 flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <h4 className="text-base font-bold text-white">{edu.degree}</h4>
                    <p className="text-xs text-[var(--accent-color)] font-medium">{edu.institution}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono font-semibold text-slate-300">
                    {edu.period}
                  </span>
                </div>
                {edu.details && (
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    {edu.details}
                  </p>
                )}
              </div>
            ))}
          </motion.div>

          {/* Right Column: Certifications */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-2">
              <Award className="w-5 h-5 text-[var(--accent-color)]" />
              Industry Certifications
            </h3>

            <div className="grid grid-cols-1 gap-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <div
                  key={idx}
                  className="glass-panel glass-panel-hover p-5 rounded-2xl border border-slate-800/80 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-[var(--accent-color)] group-hover:scale-110 transition-transform">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-100 group-hover:text-[var(--accent-color)] transition-colors">
                        {cert.name}
                      </h4>
                      <p className="text-xs text-slate-400">{cert.issuer}</p>
                    </div>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                </div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
