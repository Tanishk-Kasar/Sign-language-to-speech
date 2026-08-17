"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Bot,
  BrainCircuit,
  Boxes,
  Code2,
  Globe,
  Share2,
  Cpu,
} from "lucide-react";
import Hero3DGem from "./Hero3DGem";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 px-4 sm:px-8 flex items-center justify-center overflow-hidden z-10">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Headline & Hero Copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 space-y-6 text-left"
        >
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel border border-violet-500/30 text-xs sm:text-sm text-cyan-300 font-mono"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
            </span>
            <span>NEXT-GEN AI & SPATIAL SYSTEMS</span>
            <Sparkles className="w-4 h-4 text-violet-400 animate-spin-slow" />
          </motion.div>

          {/* Main Title */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[1.1]">
            Architecting <br />
            <span className="text-gradient-accent">Intelligent 3D</span> & <br />
            Speech-AI Realities
          </h1>

          {/* Body Bio */}
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl leading-relaxed font-sans">
            I build high-performance full-stack applications with real-time computer vision,
            glassmorphic interactive interfaces, and spatial 3D web experiences designed for maximum human impact.
          </p>

          {/* Key Tech Badges */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            {[
              { label: "Computer Vision", icon: BrainCircuit },
              { label: "WebGL / Three.js", icon: Boxes },
              { label: "AI & Neural Net Pipelines", icon: Bot },
              { label: "React / Next.js 14", icon: Code2 },
            ].map((badge, idx) => {
              const Icon = badge.icon;
              return (
                <div
                  key={idx}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-pill text-xs font-mono text-gray-300 border border-white/10 hover:border-violet-400/40 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5 text-cyan-400" />
                  {badge.label}
                </div>
              );
            })}
          </div>

          {/* Call to Actions & Social Links */}
          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="#projects"
              className="glass-specular flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 text-white font-semibold text-sm shadow-xl shadow-violet-600/30 hover:shadow-cyan-500/30 transition-all duration-300 hover:scale-[1.02] active:scale-95"
            >
              Explore 3D Work & AI Projects
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#playground"
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-2xl glass-panel text-gray-200 hover:text-white font-medium text-sm hover:border-violet-500/40 transition-all duration-300 active:scale-95"
            >
              <Bot className="w-4 h-4 text-cyan-400" />
              Try AI Sign Simulator
            </a>

            {/* Social / Link Icons */}
            <div className="flex items-center justify-center gap-2 pt-2 sm:pt-0 sm:ml-2">
              {[
                { icon: Globe, href: "#", title: "Global Portfolio" },
                { icon: Cpu, href: "#skills", title: "Tech Stack" },
                { icon: Share2, href: "#contact", title: "Connect" },
              ].map((soc, i) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={i}
                    href={soc.href}
                    title={soc.title}
                    className="p-3 rounded-xl glass-panel text-gray-400 hover:text-white hover:border-cyan-400/50 transition-all duration-300 active:scale-90"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Live Quick Metric Counter */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg">
            <div>
              <div className="text-2xl font-heading font-bold text-white text-gradient-accent">5+</div>
              <div className="text-xs text-gray-400 font-mono">Years Exp.</div>
            </div>
            <div>
              <div className="text-2xl font-heading font-bold text-white text-gradient">20+</div>
              <div className="text-xs text-gray-400 font-mono">AI & WebGL Apps</div>
            </div>
            <div>
              <div className="text-2xl font-heading font-bold text-white text-gradient-gold">99.8%</div>
              <div className="text-xs text-gray-400 font-mono">Gesture Accuracy</div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: 3D Interactive Gem Canvas Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative rounded-3xl p-1 bg-gradient-to-b from-white/20 via-violet-500/20 to-transparent backdrop-blur-3xl shadow-2xl">
            <div className="rounded-[22px] bg-black/40 backdrop-blur-2xl p-4 border border-white/10 overflow-hidden relative">
              {/* Card Glass Top Bar */}
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/50 px-2.5 py-0.5 rounded-full border border-cyan-500/30">
                  REALTIME_PHYSICS.GLSL
                </span>
              </div>

              {/* 3D WebGL Canvas Canvas container */}
              <Hero3DGem />

              {/* Bottom Interactive Prompt */}
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs font-mono text-gray-300">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
                  Interact: Drag mouse to tilt 3D spatial prism
                </span>
                <span className="text-violet-400 font-semibold">60 FPS</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
