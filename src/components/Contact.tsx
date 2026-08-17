"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Mail,
  MapPin,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Terminal,
} from "lucide-react";
import confetti from "canvas-confetti";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      confetti({
        particleCount: 50,
        spread: 80,
        origin: { y: 0.6 },
      });
    }, 1200);
  };

  return (
    <section id="contact" className="relative py-28 px-4 sm:px-8 z-10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Title */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-white/10 text-xs font-mono text-cyan-400">
            <Mail className="w-3.5 h-3.5" />
            <span>LET&apos;S BUILD SOMETHING GREAT</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white">
            Get in Touch &amp; <span className="text-gradient-accent">Collaborate</span>
          </h2>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Have a project idea, want to integrate sign-language vision AI into your product, or build a high-performance WebGL application? Drop me a line below!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl glass-card border border-white/10 space-y-6">
              <h3 className="font-heading font-bold text-2xl text-white flex items-center gap-2">
                Direct Channels
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                I respond within 24 hours. Open for full-time architectural roles, high-impact consulting, or custom spatial AI development.
              </p>

              <div className="space-y-4 pt-2">
                {[
                  {
                    icon: Mail,
                    title: "Email",
                    value: "alex.rivera.ai@example.com",
                    action: "mailto:alex.rivera.ai@example.com",
                  },
                  {
                    icon: MapPin,
                    title: "Location",
                    value: "San Francisco, CA / Remote Worldwide",
                    action: "#",
                  },
                  {
                    icon: MessageSquare,
                    title: "Availability",
                    value: "Immediate (Q3/Q4 Projects)",
                    action: "#",
                  },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-violet-500/40 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-cyan-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 font-mono">{item.title}</div>
                        <a
                          href={item.action}
                          className="text-sm font-medium text-white hover:text-cyan-300 transition-colors"
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Status Pill */}
            <div className="p-6 rounded-3xl glass-panel border border-cyan-500/30 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-mono text-gray-200">
                  Accepting New AI & 3D Web Commissions
                </span>
              </div>
              <Sparkles className="w-4 h-4 text-cyan-400 animate-spin-slow" />
            </div>
          </div>

          {/* Right Column: Glassmorphic Contact Form */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl p-1 bg-gradient-to-b from-white/20 via-violet-500/20 to-transparent backdrop-blur-3xl shadow-2xl">
              <div className="rounded-[22px] bg-black/60 backdrop-blur-2xl p-8 border border-white/10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-heading font-bold text-2xl text-white">
                      Message Transmitted Successfully!
                    </h3>
                    <p className="text-gray-300 text-sm max-w-md mx-auto">
                      Thank you for reaching out, {formState.name}. I have received your message and will get back to you shortly.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-xl glass-panel text-xs font-mono text-cyan-400 hover:border-cyan-400"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-gray-300">Your Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="Elena Rostova"
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl glass-input text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-gray-300">Your Email *</label>
                        <input
                          type="email"
                          required
                          placeholder="elena@company.com"
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl glass-input text-sm"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono text-gray-300">Subject</label>
                      <input
                        type="text"
                        placeholder="Project Inquiry / Spatial Web Contract"
                        value={formState.subject}
                        onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl glass-input text-sm"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono text-gray-300">Your Message *</label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Tell me about your project scope, timeline, and goals..."
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl glass-input text-sm resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="glass-specular w-full py-4 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 text-white font-semibold text-sm shadow-xl shadow-violet-600/30 flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-95 transition-all"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                          Transmitting Encrypted Payload...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Glassmorphism Sleek Footer */}
        <footer className="pt-16 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono text-gray-400">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-400 flex items-center justify-center font-bold text-white text-xs">
              A
            </div>
            <span>© {new Date().getFullYear()} Alex Rivera. Crafted with Glassmorphism & WebGL 3D.</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-cyan-400 transition-colors">
              About
            </a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">
              Projects
            </a>
            <a href="#playground" className="hover:text-cyan-400 transition-colors">
              AI Playground
            </a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span>Status: All Systems Operational</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
