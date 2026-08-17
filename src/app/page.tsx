import GlassBackground from "@/components/GlassBackground";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Playground from "@/components/Playground";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#080b14] text-gray-100 overflow-x-hidden selection:bg-violet-500/30 selection:text-white">
      {/* Interactive Ambient Glass Canvas Background */}
      <GlassBackground />

      {/* Navigation Bar */}
      <Header />

      {/* Main Sections */}
      <Hero />
      <About />
      <Projects />
      <Playground />
      <Contact />
    </main>
  );
}
