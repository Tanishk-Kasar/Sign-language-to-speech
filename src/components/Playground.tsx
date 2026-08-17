"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Volume2,
  Play,
  Bot,
  Activity,
  CheckCircle2,
  Terminal,
  Cpu,
} from "lucide-react";
import confetti from "canvas-confetti";

interface GesturePreset {
  id: string;
  sign: string;
  text: string;
  confidence: number;
  speechText: string;
  vectorLandmarks: number[];
}

const GESTURE_PRESETS: GesturePreset[] = [
  {
    id: "g1",
    sign: "👋 Welcome / Hello",
    text: "Hello, welcome to my portfolio!",
    confidence: 99.8,
    speechText: "Hello, welcome to my portfolio!",
    vectorLandmarks: [0.2, 0.8, 0.4, 0.9, 0.1, 0.7, 0.5, 0.8],
  },
  {
    id: "g2",
    sign: "🤝 Thank You",
    text: "Thank you for exploring my AI work.",
    confidence: 98.9,
    speechText: "Thank you for exploring my AI work.",
    vectorLandmarks: [0.1, 0.5, 0.9, 0.2, 0.3, 0.6, 0.8, 0.4],
  },
  {
    id: "g3",
    sign: "🚀 Hire Me",
    text: "Let's build something extraordinary together!",
    confidence: 99.5,
    speechText: "Let's build something extraordinary together!",
    vectorLandmarks: [0.6, 0.3, 0.7, 0.8, 0.2, 0.5, 0.9, 0.1],
  },
  {
    id: "g4",
    sign: "✨ Innovation",
    text: "Combining spatial 3D with neural speech AI.",
    confidence: 97.4,
    speechText: "Combining spatial 3D with neural speech AI.",
    vectorLandmarks: [0.4, 0.9, 0.2, 0.5, 0.8, 0.1, 0.3, 0.7],
  },
];

export default function Playground() {
  const [selectedPreset, setSelectedPreset] = useState<GesturePreset>(GESTURE_PRESETS[0]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    "[SYSTEM] AI Gesture Engine Initialized v2.4",
    "[VISION] MediaPipe 21-Landmark Vector Active",
    "[AUDIO] Speech Synthesis Ready",
  ]);

  const addLog = (msg: string) => {
    setLogs((prev) => [msg, ...prev.slice(0, 5)]);
  };

  const handleSimulateGesture = (preset: GesturePreset) => {
    setSelectedPreset(preset);
    setIsSimulating(true);
    addLog(`[GESTURE_DETECTED] Hand landmark vector mapped -> ${preset.sign}`);

    setTimeout(() => {
      setIsSimulating(false);
      addLog(`[NLP_TRANSLATED] Text: "${preset.text}" (Conf: ${preset.confidence}%)`);
      speakText(preset.speechText);
      confetti({
        particleCount: 25,
        spread: 60,
        origin: { y: 0.7 },
      });
    }, 900);
  };

  const speakText = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;

      utterance.onstart = () => {
        setIsSpeaking(true);
        addLog(`[TTS_AUDIO] Synthesizing speech stream...`);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        addLog(`[TTS_AUDIO] Playback complete.`);
      };

      window.speechSynthesis.speak(utterance);
    } else {
      setIsSpeaking(true);
      setTimeout(() => setIsSpeaking(false), 2000);
    }
  };

  return (
    <section id="playground" className="relative py-28 px-4 sm:px-8 z-10">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Title */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-white/10 text-xs font-mono text-cyan-400">
            <Bot className="w-3.5 h-3.5" />
            <span>INTERACTIVE SIGN-LANGUAGE SPEECH DEMO</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white">
            Experience <span className="text-gradient-accent">Sign-to-Speech AI</span> Live
          </h2>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Select a gesture below to simulate hand landmark vector detection, computer vision translation, and neural speech synthesis in real time.
          </p>
        </div>

        {/* Playground Interactive Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Preset Controls */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-mono text-violet-400 uppercase tracking-widest flex items-center gap-2">
                <Cpu className="w-4 h-4" /> Select Gesture Preset to Test
              </span>

              <div className="grid grid-cols-1 gap-3">
                {GESTURE_PRESETS.map((preset) => {
                  const isSelected = selectedPreset.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => handleSimulateGesture(preset)}
                      className={`group p-4 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between ${
                        isSelected
                          ? "glass-panel border-cyan-400/60 bg-white/10 shadow-lg shadow-cyan-500/10"
                          : "bg-white/[0.02] border-white/10 text-gray-400 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="font-heading font-semibold text-base text-white flex items-center gap-2">
                          {preset.sign}
                        </div>
                        <div className="text-xs text-gray-400 font-mono">
                          Confidence: {preset.confidence}%
                        </div>
                      </div>

                      <div className="p-2.5 rounded-xl bg-white/5 group-hover:bg-cyan-500/20 text-cyan-400 transition-colors">
                        <Play className="w-4 h-4" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Action Bar */}
            <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-gray-300">
                <span>Audio Engine Status:</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> READY
                </span>
              </div>
              <button
                onClick={() => speakText(selectedPreset.speechText)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 text-white font-medium text-xs flex items-center justify-center gap-2 shadow-lg shadow-violet-500/20 active:scale-95 transition-transform"
              >
                <Volume2 className="w-4 h-4 animate-pulse" />
                Re-play Speech Synthesis Output
              </button>
            </div>
          </div>

          {/* Right Column: Simulated Camera / Vector Mesh Feed */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 rounded-3xl p-1 bg-gradient-to-b from-white/20 via-violet-500/20 to-transparent backdrop-blur-3xl shadow-2xl flex flex-col justify-between">
              <div className="rounded-[22px] bg-black/60 backdrop-blur-2xl p-6 border border-white/10 flex-1 flex flex-col justify-between space-y-6">
                {/* Console Bar */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="text-xs font-mono text-gray-400 ml-2">
                      VISION_FEED_SIMULATOR.SYS
                    </span>
                  </div>
                  <span className="text-xs font-mono text-cyan-400 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 animate-pulse" /> 60 FPS
                  </span>
                </div>

                {/* Simulated Hand Landmark Canvas Visualizer */}
                <div className="relative h-64 rounded-2xl bg-slate-950 border border-white/10 overflow-hidden flex items-center justify-center p-6">
                  {/* Grid Lines */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:20px_20px]" />

                  {/* Dynamic Gesture Skeleton Connection Dots */}
                  <div className="relative z-10 flex flex-col items-center justify-center space-y-4">
                    {isSimulating ? (
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-12 h-12 rounded-full border-4 border-cyan-400 border-t-transparent animate-spin" />
                        <span className="text-xs font-mono text-cyan-300 animate-pulse">
                          Mapping 21 Hand Landmarks...
                        </span>
                      </div>
                    ) : (
                      <>
                        <div className="relative flex items-center justify-center">
                          {/* Animated vector landmark nodes */}
                          <div className="w-24 h-24 rounded-full border border-violet-500/40 bg-violet-500/10 flex items-center justify-center animate-pulse">
                            <Bot className="w-12 h-12 text-cyan-400" />
                          </div>
                          {selectedPreset.vectorLandmarks.map((val, i) => (
                            <motion.div
                              key={i}
                              animate={{
                                scale: [1, 1.3, 1],
                                opacity: [0.4, 0.9, 0.4],
                              }}
                              transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                              className="absolute w-3 h-3 rounded-full bg-cyan-400 shadow-md shadow-cyan-400"
                              style={{
                                top: `${20 + val * 60}%`,
                                left: `${15 + ((i * 12) % 70)}%`,
                              }}
                            />
                          ))}
                        </div>

                        <div className="text-center space-y-1">
                          <div className="text-xs font-mono text-violet-300">
                            Active Gesture: <span className="text-white font-bold">{selectedPreset.sign}</span>
                          </div>
                          <div className="text-[11px] font-mono text-emerald-400">
                            Match Confidence: {selectedPreset.confidence}%
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Speech Pulse Indicator Overlay */}
                  <AnimatePresence>
                    {isSpeaking && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-violet-600/90 text-white backdrop-blur-md flex items-center justify-between text-xs font-mono border border-white/20 shadow-xl"
                      >
                        <span className="flex items-center gap-2">
                          <Volume2 className="w-4 h-4 animate-bounce text-cyan-300" />
                          Speaking aloud...
                        </span>
                        <span className="truncate max-w-[200px] font-bold">
                          &quot;{selectedPreset.speechText}&quot;
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Live Console Output Terminal */}
                <div className="p-4 rounded-xl bg-black/80 border border-white/10 font-mono text-xs space-y-1.5 text-gray-300">
                  <div className="text-[10px] text-gray-400 uppercase tracking-widest flex items-center gap-1.5 pb-1 border-b border-white/10">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" /> Real-time System Telemetry Logs
                  </div>
                  {logs.map((log, i) => (
                    <div key={i} className="text-gray-300 truncate">
                      {log}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
