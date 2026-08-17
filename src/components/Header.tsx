"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  User,
  FolderGit2,
  Cpu,
  Mail,
  Volume2,
  VolumeX,
  Menu,
  X,
  Terminal,
} from "lucide-react";

const navItems = [
  { name: "About", href: "#about", icon: User },
  { name: "Projects", href: "#projects", icon: FolderGit2 },
  { name: "Tech Stack", href: "#skills", icon: Cpu },
  { name: "AI Playground", href: "#playground", icon: Terminal },
  { name: "Contact", href: "#contact", icon: Mail },
];

export default function Header() {
  const [, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isMuted, setIsMuted] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active section detection
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleSound = () => {
    setIsMuted(!isMuted);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo with Glass Pill */}
        <motion.a
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="group relative flex items-center gap-3 px-4 py-2 rounded-2xl glass-panel hover:border-violet-500/40 transition-all duration-300"
        >
          <div className="relative w-8 h-8 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-400 flex items-center justify-center font-heading font-bold text-white shadow-lg shadow-violet-500/30 group-hover:rotate-12 transition-transform duration-300">
            A
            <div className="absolute inset-0 rounded-xl bg-white/20 blur-xs" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-white tracking-wider text-sm sm:text-base flex items-center gap-1.5">
              ALEX RIVERA
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            </span>
            <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">
              AI & Systems Architect
            </span>
          </div>
        </motion.a>

        {/* Desktop Navigation Glass Bar */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="hidden md:flex items-center gap-1.5 p-1.5 rounded-full glass-panel border border-white/10 shadow-2xl backdrop-blur-2xl bg-black/30"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.name}
                href={item.href}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-300 ${
                  isActive
                    ? "text-white bg-white/10 shadow-inner border border-white/20"
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-cyan-400" : "text-gray-400"}`} />
                {item.name}
                {isActive && (
                  <motion.div
                    layoutId="navGlow"
                    className="absolute inset-0 rounded-full bg-violet-500/20 blur-xs -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </motion.nav>

        {/* Right Controls (Ambient Sound + Hire Me CTA) */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={toggleSound}
            title={isMuted ? "Enable ambient audio feedback" : "Mute ambient audio"}
            className="p-2.5 rounded-xl glass-panel text-gray-300 hover:text-white hover:border-cyan-500/40 transition-all duration-300 active:scale-95"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-gray-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-cyan-400 animate-pulse" />
            )}
          </button>

          <a
            href="#contact"
            className="relative group overflow-hidden px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 text-white font-medium text-xs tracking-wider shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all duration-300 active:scale-95"
          >
            <span className="relative z-10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              AVAILABLE FOR HIRE
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2.5 rounded-xl glass-panel text-gray-300 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-3 max-w-7xl mx-auto rounded-2xl glass-card p-4 overflow-hidden border border-white/10 bg-black/80 backdrop-blur-3xl"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-200 hover:bg-white/10 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-cyan-400" />
                    {item.name}
                  </a>
                );
              })}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-gray-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Status: Ready for projects
                </span>
                <button
                  onClick={toggleSound}
                  className="p-2 rounded-lg glass-panel text-xs text-gray-300 flex items-center gap-1.5"
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-cyan-400" />}
                  Sound
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
