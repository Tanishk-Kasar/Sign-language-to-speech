"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Cpu,
  Layers,
  Sparkles,
  Zap,
  Globe,
  Terminal,
  ShieldCheck,
  Award,
  Briefcase,
  CheckCircle2,
} from "lucide-react";

const skillCategories = [
  {
    id: "ai",
    title: "AI & Computer Vision",
    icon: Brain,
    color: "from-violet-500 to-fuchsia-500",
    skills: [
      { name: "MediaPipe Gesture Recognition", level: 95 },
      { name: "TensorFlow.js / PyTorch", level: 90 },
      { name: "OpenCV / Image Pipelines", level: 92 },
      { name: "Realtime Speech Synth (TTS)", level: 88 },
      { name: "LLM & Vector Search RAG", level: 85 },
    ],
  },
  {
    id: "frontend",
    title: "Spatial & Modern Frontend",
    icon: Cpu,
    color: "from-cyan-400 to-blue-600",
    skills: [
      { name: "React 18 / Next.js 14 App Router", level: 98 },
      { name: "Three.js / WebGL / Shaders", level: 88 },
      { name: "Tailwind CSS & Glassmorphism UI", level: 96 },
      { name: "Framer Motion & 3D Parallax", level: 94 },
      { name: "TypeScript Architecture", level: 95 },
    ],
  },
  {
    id: "backend",
    title: "Backend & Cloud Architecture",
    icon: Layers,
    color: "from-emerald-400 to-teal-600",
    skills: [
      { name: "Node.js / Express & WebSockets", level: 92 },
      { name: "Python / FastAPI Microservices", level: 90 },
      { name: "PostgreSQL / Redis / Prisma", level: 88 },
      { name: "Docker & Kubernetes Deployment", level: 84 },
      { name: "Serverless Edge Functions", level: 90 },
    ],
  },
];

const timeline = [
  {
    year: "2023 - Present",
    role: "Lead AI & Spatial Web Architect",
    company: "Aetheria Vision Labs",
    description:
      "Engineering real-time sign language computer vision engines with low latency WebGL rendering pipelines, serving accessibility tools to thousands of users.",
    highlights: ["Sub-50ms Gesture Translation", "Next.js 14 Spatial Engine", "Glassmorphic Design System"],
  },
  {
    year: "2021 - 2023",
    role: "Senior Full-Stack WebGL Engineer",
    company: "Nexus Interactive",
    description:
      "Built immersive 3D interactive product configurators and custom GLSL shaders for enterprise client applications.",
    highlights: ["Three.js 3D Viewer", "Custom Shader Library", "Performance Optimization (+40% FPS)"],
  },
  {
    year: "2019 - 2021",
    role: "Machine Learning & Software Developer",
    company: "Cognitive Tech Solutions",
    description:
      "Developed Python computer vision models for gesture control and integrated text-to-speech synthesize algorithms.",
    highlights: ["OpenCV Pipeline", "PyTorch Model Quantization", "Accessibility API Suite"],
  },
];

export default function About() {
  const [activeTab, setActiveTab] = useState("ai");

  const currentCategory = skillCategories.find((c) => c.id === activeTab) || skillCategories[0];

  return (
    <section id="about" className="relative py-28 px-4 sm:px-8 z-10">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-white/10 text-xs font-mono text-cyan-400">
            <Zap className="w-3.5 h-3.5" />
            <span>BACKGROUND & CAPABILITIES</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white">
            Engineering at the Intersection of <span className="text-gradient-accent">AI & Design</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Passionate about bridging the gap between human gestures and machine intelligence. I craft high-performance interactive interfaces backed by cutting-edge neural networks.
          </p>
        </div>

        {/* Highlight Grid / Bio Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Brain,
              title: "AI Accessibility Focus",
              desc: "Specialized in Computer Vision algorithms that convert real-time physical gestures into fluid speech and structured data.",
              border: "hover:border-violet-500/50",
              accent: "text-violet-400",
            },
            {
              icon: Globe,
              title: "3D & Spatial Design",
              desc: "Mastery over WebGL, Three.js shaders, and glassmorphic UI systems that feel alive, responsive, and visually stunning.",
              border: "hover:border-cyan-500/50",
              accent: "text-cyan-400",
            },
            {
              icon: ShieldCheck,
              title: "Enterprise Grade Code",
              desc: "Clean TypeScript architecture, strictly typed state machines, and micro-animations optimized for 60+ FPS performance.",
              border: "hover:border-emerald-500/50",
              accent: "text-emerald-400",
            },
          ].map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`p-8 rounded-3xl glass-card relative group ${card.border}`}
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className={`w-6 h-6 ${card.accent}`} />
                </div>
                <h3 className="font-heading font-semibold text-xl text-white mb-3 flex items-center gap-2">
                  {card.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">{card.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Skill Orbit & Bars Section */}
        <div id="skills" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8">
          {/* Skill Tabs Control */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono text-violet-400 tracking-wider uppercase">
                Interactive Stack Explorer
              </span>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white">
                Technical Proficiency & Mastery
              </h3>
            </div>

            <div className="flex flex-col gap-3">
              {skillCategories.map((cat) => {
                const Icon = cat.icon;
                const isSelected = activeTab === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveTab(cat.id)}
                    className={`flex items-center justify-between p-4 rounded-2xl border text-left transition-all duration-300 ${
                      isSelected
                        ? "glass-panel border-violet-500/50 bg-white/10 shadow-lg shadow-violet-500/10"
                        : "bg-white/[0.02] border-white/5 text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${cat.color} flex items-center justify-center text-white`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-heading font-semibold text-sm text-white">{cat.title}</div>
                        <div className="text-xs text-gray-400 font-mono">{cat.skills.length} core technologies</div>
                      </div>
                    </div>
                    <Sparkles className={`w-4 h-4 ${isSelected ? "text-cyan-400 animate-spin-slow" : "opacity-0"}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Skill Progress Glass Card */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl glass-card border border-white/15 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <Terminal className="w-5 h-5 text-cyan-400" />
                  <span className="font-heading font-semibold text-lg text-white">
                    {currentCategory.title}
                  </span>
                </div>
                <span className="text-xs font-mono text-gray-400">Live Skill Ratings</span>
              </div>

              <div className="space-y-5">
                {currentCategory.skills.map((skill, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-gray-200 font-medium">{skill.name}</span>
                      <span className="text-cyan-400 font-bold">{skill.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden relative">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.8, delay: idx * 0.1 }}
                        className={`h-full rounded-full bg-gradient-to-r ${currentCategory.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="pt-12 space-y-8">
          <div className="flex items-center gap-3">
            <Briefcase className="w-6 h-6 text-violet-400" />
            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white">
              Career Evolution & Milestones
            </h3>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l border-white/15 space-y-12">
            {timeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="relative group"
              >
                {/* Timeline Dot with Glow */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1 w-5 h-5 rounded-full bg-black border-2 border-violet-500 group-hover:border-cyan-400 group-hover:scale-125 transition-all duration-300 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                </div>

                <div className="p-6 sm:p-8 rounded-3xl glass-card space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono text-cyan-400 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30">
                      {item.year}
                    </span>
                    <span className="text-xs font-mono text-gray-400 flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-violet-400" />
                      {item.company}
                    </span>
                  </div>

                  <h4 className="font-heading font-bold text-xl text-white">{item.role}</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.highlights.map((h, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 text-xs text-gray-300 px-3 py-1 rounded-lg glass-pill"
                      >
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
