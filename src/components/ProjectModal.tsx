import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../types/portfolio';
import { X, ExternalLink, Github, Sparkles, CheckCircle2 } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-panel border border-slate-800 rounded-3xl p-6 sm:p-8 z-10 shadow-2xl"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Featured Badge */}
          {project.featured && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-glow)] border border-[var(--accent-border)] text-[var(--accent-color)] text-xs font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Featured Project
            </span>
          )}

          {/* Title & Tagline */}
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
            {project.title}
          </h3>
          <p className="text-slate-400 text-sm mb-6">
            {project.shortDescription}
          </p>

          {/* Project Image */}
          <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden mb-6 border border-slate-800">
            <img 
              src={project.thumbnail} 
              alt={project.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
          </div>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Detailed Overview */}
          <div className="mb-6">
            <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-2">
              Overview & Architecture
            </h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              {project.fullDescription}
            </p>
          </div>

          {/* Key Technical Highlights */}
          <div className="mb-8">
            <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-3">
              Key Engineering Achievements
            </h4>
            <div className="flex flex-col gap-2.5">
              {project.highlights.map((highlight, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-[var(--accent-color)] shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Action Buttons */}
          <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-[var(--accent-color)] hover:brightness-110 shadow-md shadow-[var(--accent-glow)] transition-all"
              >
                Live Demo
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                Source Code
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
