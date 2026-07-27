import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { HERO_DATA } from '../data/portfolioData';
import { Mail, Send, MapPin, CheckCircle, AlertCircle, Github, Linkedin, Globe } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Invalid email address';
    }
    if (!formData.message.trim()) errs.message = 'Message cannot be empty';
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      
      try {
        const response = await fetch(`https://formsubmit.co/ajax/${HERO_DATA.socials.email}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            _subject: formData.subject || `Portfolio Contact Message from ${formData.name}`,
            message: formData.message
          })
        });

        const result = await response.json().catch(() => ({}));

        if (response.ok || result.success === 'true' || result.success === true) {
          setIsSubmitting(false);
          setSubmitted(true);
          
          // Trigger celebratory confetti burst!
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });

          // Reset form after delay
          setFormData({ name: '', email: '', subject: '', message: '' });
        } else {
          setIsSubmitting(false);
          setSubmitError(result.message || 'Failed to submit via server. Please use the direct email link below.');
        }
      } catch (err) {
        setIsSubmitting(false);
        setSubmitError('Unable to send message automatically. Please click "Send via Mail Client" below.');
      }
    }
  };

  const mailtoUrl = `mailto:${HERO_DATA.socials.email}?subject=${encodeURIComponent(
    formData.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
  )}`;

  return (
    <section id="contact" className="py-6 sm:py-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-[var(--accent-color)] mb-3">
            <Mail className="w-3.5 h-3.5" />
            Let's Connect
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Get In Touch
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mt-3">
            Have a project in mind, a job opportunity, or just want to talk tech? Send a message below and I'll respond promptly.
          </p>
          <div className="w-16 h-1 bg-[var(--accent-color)] rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Location & Online Profiles */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Location & Preferred Work Cities Card */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-[var(--accent-color)] shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white mb-1">Base & Preferred Locations</h4>
                <p className="text-xs text-slate-300 mb-3">
                  Based in <span className="font-semibold text-white">Uttar Pradesh, India</span>
                </p>
                <div className="flex flex-col gap-1.5 text-xs text-slate-400">
                  <span className="font-semibold text-slate-200">Preferred Work Locations:</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    <span className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] text-[var(--accent-color)] font-medium">Noida</span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] text-[var(--accent-color)] font-medium">Delhi NCR</span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] text-[var(--accent-color)] font-medium">Gurgaon</span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] text-slate-300 font-medium">All India (Remote & Relocation)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Connect Online Card */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-[var(--accent-color)] shrink-0">
                <Globe className="w-6 h-6" />
              </div>
              <div className="w-full">
                <h4 className="text-sm font-bold text-white mb-1">Online Professional Profiles</h4>
                <p className="text-xs text-slate-400 mb-4">Connect with me across developer platforms</p>
                <div className="flex items-center gap-3">
                  <a
                    href={HERO_DATA.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200 hover:text-white hover:border-[var(--accent-border)] transition-all flex items-center justify-center gap-2"
                  >
                    <Linkedin className="w-4 h-4 text-[#0077b5]" />
                    LinkedIn
                  </a>
                  <a
                    href={HERO_DATA.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200 hover:text-white hover:border-[var(--accent-border)] transition-all flex items-center justify-center gap-2"
                  >
                    <Github className="w-4 h-4 text-white" />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800"
          >
            {submitted ? (
              <div className="py-12 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mb-4">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent Successfully!</h3>
                <p className="text-slate-300 text-sm max-w-md mb-6">
                  Thank you for reaching out. Your message has been sent directly to Divyanshu, who will review it and reply shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-[var(--accent-color)] hover:brightness-110"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {submitError && (
                  <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                    <a
                      href={mailtoUrl}
                      className="text-xs font-bold text-[var(--accent-color)] hover:underline self-start mt-1"
                    >
                      Click here to send via Mail Client &rarr;
                    </a>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Your Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-900/90 border text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-colors ${
                        errors.name ? 'border-rose-500/80 focus:border-rose-500' : 'border-slate-800 focus:border-[var(--accent-color)]'
                      }`}
                    />
                    {errors.name && (
                      <span className="flex items-center gap-1 text-[11px] text-rose-400 mt-1">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Your Email <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-900/90 border text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-colors ${
                        errors.email ? 'border-rose-500/80 focus:border-rose-500' : 'border-slate-800 focus:border-[var(--accent-color)]'
                      }`}
                    />
                    {errors.email && (
                      <span className="flex items-center gap-1 text-[11px] text-rose-400 mt-1">
                        <AlertCircle className="w-3 h-3" /> {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                {/* Subject Input */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Project Inquiry / Job Opportunity"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[var(--accent-color)] transition-colors"
                  />
                </div>

                {/* Message Input */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Message <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell me about your project or inquiry..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-900/90 border text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-colors resize-none ${
                      errors.message ? 'border-rose-500/80 focus:border-rose-500' : 'border-slate-800 focus:border-[var(--accent-color)]'
                    }`}
                  />
                  {errors.message && (
                    <span className="flex items-center gap-1 text-[11px] text-rose-400 mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.message}
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:flex-1 py-3.5 rounded-xl font-bold text-sm text-slate-950 bg-[var(--accent-color)] hover:brightness-110 shadow-lg shadow-[var(--accent-glow)] transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <a
                    href={mailtoUrl}
                    className="w-full sm:w-auto px-5 py-3.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:text-white transition-colors text-center"
                    title="Send using default desktop or mobile mail app"
                  >
                    Open Mail App
                  </a>
                </div>
              </form>
            )}
          </motion.div>

        </div>

      </div>
    </section>
  );
};
