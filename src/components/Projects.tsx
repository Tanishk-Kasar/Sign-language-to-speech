"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Sparkles,
  Layers,
  Bot,
  Globe,
  X,
  Boxes,
  Zap,
} from "lucide-react";

export interface Project {
  id: string;
  title: string;
  category: "ai" | "webgl" | "fullstack";
  tagline: string;
  description: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  accentColor: string;
  gradient: string;
  demoUrl: string;
  githubUrl: string;
  previewType: "sign" | "3d" | "spatial" | "audio";
}

const projects: Project[] = [
  {
    id: "sign-speech-ai",
    title: "Sign-Language-to-Speech Vision AI",
    category: "ai",
    tagline: "Real-time hand gesture translation engine with neural speech synthesizer",
    description:
      "AI-powered accessibility system using computer vision to recognize hand gestures, map landmark vectors, convert them into real-time text, and synthesize natural spoken voice in under 50ms latency.",
    tags: ["Computer Vision", "MediaPipe", "TensorFlow", "Web Audio API", "Next.js 14"],
    metrics: [
      { label: "Gesture Latency", value: "< 45ms" },
      { label: "Accuracy", value: "99.4%" },
      { label: "Supported Signs", value: "120+" },
    ],
    accentColor: "#8b5cf6",
    gradient: "from-violet-600 via-indigo-600 to-fuchsia-600",
    demoUrl: "#playground",
    githubUrl: "https://github.com",
    previewType: "sign",
  },
  {
    id: "nebulax-3d",
    title: "NebulaX Spatial 3D Configurator",
    category: "webgl",
    tagline: "Interactive WebGL asset customizer with custom raymarched GLSL shaders",
    description:
      "Photorealistic WebGL studio tool allowing artists to manipulate 3D spatial models in real time with bloom lighting, reflections, dynamic volumetric fog, and metallic glass physics.",
    tags: ["Three.js", "WebGL", "GLSL Shaders", "React Three Fiber", "TypeScript"],
    metrics: [
      { label: "Render Speed", value: "60 FPS" },
      { label: "Shader Layers", value: "14 Pipeline" },
      { label: "Asset Size", value: "Sub-2MB" },
    ],
    accentColor: "#06b6d4",
    gradient: "from-cyan-500 via-blue-600 to-violet-600",
    demoUrl: "#",
    githubUrl: "https://github.com",
    previewType: "3d",
  },
  {
    id: "aether-mesh",
    title: "AetherMesh Neural Audio Synthesizer",
    category: "ai",
    tagline: "Generative spatial audio landscape and ambient soundscape generator",
    description:
      "Full-stack generative AI music tool that listens to ambient room dynamics and converts biometric cursor signals into spatial binaural soundscapes.",
    tags: ["Web Audio API", "FastAPI", "Python", "PyTorch", "Next.js"],
    metrics: [
      { label: "Audio Bitrate", value: "320 kbps" },
      { label: "Channels", value: "7.1 Spatial" },
      { label: "Generation", value: "Realtime" },
    ],
    accentColor: "#d946ef",
    gradient: "from-fuchsia-600 via-pink-600 to-rose-600",
    demoUrl: "#",
    githubUrl: "https://github.com",
    previewType: "audio",
  },
  {
    id: "chrono-analytics",
    title: "ChronoSphere Glass Analytics Hub",
    category: "fullstack",
    tagline: "Enterprise real-time data dashboard with frosted glass visual widgets",
    description:
      "Interactive data visualization platform providing high-frequency telemetry, live WebSocket data streams, and glassmorphic card layouts with customizable CSS glow themes.",
    tags: ["Next.js App Router", "Tailwind CSS", "WebSockets", "Prisma", "Chart.js"],
    metrics: [
      { label: "Data Stream", value: "10k msg/s" },
      { label: "Uptime", value: "99.99%" },
      { label: "Theme Presets", value: "12 Custom" },
    ],
    accentColor: "#10b981",
    gradient: "from-emerald-500 via-teal-600 to-cyan-600",
    demoUrl: "#",
    githubUrl: "https://github.com",
    previewType: "spatial",
  },
];

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "ai" | "webgl" | "fullstack">("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = projects.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <section id="projects" className="relative py-28 px-4 sm:px-8 z-10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-white/10 text-xs font-mono text-cyan-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SELECTED WORKS & INNOVATIONS</span>
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white">
              Featured <span className="text-gradient-accent">3D & AI Projects</span>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl glass-panel border border-white/10 bg-black/40">
            {[
              { id: "all", label: "All Works", icon: Layers },
              { id: "ai", label: "AI & Vision", icon: Bot },
              { id: "webgl", label: "WebGL & 3D", icon: Boxes },
              { id: "fullstack", label: "Full-Stack", icon: Globe },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id as "all" | "ai" | "webgl" | "fullstack")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all duration-300 ${
                    active
                      ? "text-white bg-white/15 shadow-inner border border-white/20"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? "text-cyan-400" : ""}`} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative rounded-3xl p-1 bg-gradient-to-b from-white/15 via-white/5 to-transparent backdrop-blur-2xl transition-all duration-500 hover:scale-[1.01]"
            >
              <div className="rounded-[22px] bg-[#0c101d]/80 p-6 sm:p-8 border border-white/10 flex flex-col justify-between h-full space-y-6">
                {/* Card Top / Header */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-300 uppercase tracking-widest">
                      {project.category}
                    </span>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="p-2 rounded-xl glass-panel text-gray-400 hover:text-white hover:border-violet-500/50 transition-colors"
                      title="View Details"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="font-heading font-bold text-2xl text-white group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{project.tagline}</p>
                </div>

                {/* Simulated Visual Preview Box */}
                <div
                  onClick={() => setSelectedProject(project)}
                  className="cursor-pointer relative h-48 rounded-2xl overflow-hidden border border-white/10 bg-black/60 p-4 flex flex-col justify-between group-hover:border-violet-500/40 transition-all duration-300"
                >
                  {/* Dynamic background gradient glow */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-30 transition-opacity blur-xl`}
                  />

                  {/* Top preview overlay element */}
                  <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-gray-300">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      LIVE MODEL PREVIEW
                    </span>
                    <span className="px-2 py-0.5 rounded bg-black/40 border border-white/10">
                      {project.previewType.toUpperCase()}
                    </span>
                  </div>

                  {/* Middle graphic icon element */}
                  <div className="relative z-10 flex items-center justify-center my-auto">
                    {project.previewType === "sign" && (
                      <div className="flex items-center gap-3 bg-white/10 px-4 py-3 rounded-2xl backdrop-blur-md border border-white/20">
                        <Bot className="w-8 h-8 text-cyan-400 animate-bounce" />
                        <span className="font-mono text-xs text-white">&quot;Hello&quot; ➔ [Audio Output]</span>
                      </div>
                    )}
                    {project.previewType === "3d" && (
                      <div className="w-16 h-16 rounded-2xl border-2 border-cyan-400/60 rotate-45 flex items-center justify-center bg-cyan-500/10 animate-spin-slow">
                        <Boxes className="w-8 h-8 text-cyan-300 -rotate-45" />
                      </div>
                    )}
                    {project.previewType === "audio" && (
                      <div className="flex items-center gap-1.5">
                        {[40, 70, 30, 90, 50, 80, 40, 100, 60].map((h, i) => (
                          <div
                            key={i}
                            className="w-1.5 bg-fuchsia-400 rounded-full animate-pulse"
                            style={{ height: `${h}%`, animationDelay: `${i * 0.15}s` }}
                          />
                        ))}
                      </div>
                    )}
                    {project.previewType === "spatial" && (
                      <div className="grid grid-cols-2 gap-2 w-full max-w-[160px]">
                        <div className="p-2 rounded bg-white/10 text-[10px] font-mono">CPU 24%</div>
                        <div className="p-2 rounded bg-white/10 text-[10px] font-mono text-emerald-400">FPS 60</div>
                      </div>
                    )}
                  </div>

                  <div className="relative z-10 text-xs font-mono text-cyan-400 flex items-center justify-between">
                    <span>Click card to open full case study</span>
                    <Zap className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Tech Tags */}
                <div className="space-y-4 pt-2">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-[11px] font-mono text-gray-300 px-2.5 py-1 rounded-lg glass-pill border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                    {project.metrics.map((m, i) => (
                      <div key={i}>
                        <div className="text-xs text-gray-400 font-mono">{m.label}</div>
                        <div className="text-sm font-bold text-white font-mono text-gradient-accent">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-3xl rounded-3xl glass-card p-6 sm:p-8 border border-white/20 bg-[#0c101d] overflow-hidden max-h-[90vh] overflow-y-auto space-y-6"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2.5 rounded-xl glass-panel text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
                  {selectedProject.category} Project
                </span>
                <h3 className="font-heading font-bold text-3xl text-white">
                  {selectedProject.title}
                </h3>
              </div>

              <p className="text-gray-300 text-base leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl glass-panel border border-white/10">
                {selectedProject.metrics.map((m, i) => (
                  <div key={i} className="text-center">
                    <div className="text-xs text-gray-400 font-mono">{m.label}</div>
                    <div className="text-lg font-bold text-cyan-300 font-mono">{m.value}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-mono text-gray-400 uppercase">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((t, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg glass-pill text-xs font-mono text-white"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                <a
                  href={selectedProject.demoUrl}
                  onClick={() => setSelectedProject(null)}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-medium text-xs flex items-center justify-center gap-2"
                >
                  Launch Interactive Demo
                  <Zap className="w-4 h-4" />
                </a>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl glass-panel text-gray-300 hover:text-white font-medium text-xs flex items-center justify-center gap-2"
                >
                  View Source Code
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
