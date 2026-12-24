import About from "./components/About";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Technologies from "./components/Technologies";
import Skills from "./components/Skills";
import Project from "./components/Project";
import Contact from "./components/Contact";
import ScrollEffects from "./components/ScrollEffects";
import SkillTicker from "./components/SkillTicker";
import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";
import { CONTACT } from "./constants";

const SPARKS = [
  { top: "14%", left: "12%", delay: "0s", size: "h-1.5 w-1.5" },
  { top: "24%", left: "84%", delay: "1.2s", size: "h-1 w-1" },
  { top: "52%", left: "6%", delay: "2.1s", size: "h-1 w-1" },
  { top: "64%", left: "92%", delay: "0.7s", size: "h-1.5 w-1.5" },
  { top: "82%", left: "22%", delay: "1.6s", size: "h-1 w-1" },
  { top: "40%", left: "72%", delay: "2.8s", size: "h-1 w-1" },
];

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#06060b] text-neutral-300">
      <ScrollEffects />

      {/* Ambient Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-grid-pattern opacity-60" />
        <div className="animate-orb absolute -top-32 left-1/2 -translate-x-1/2 h-[520px] w-[780px] rounded-full bg-gradient-to-r from-cyan-500/20 via-purple-600/20 to-pink-500/15 blur-[120px]" />
        <div className="animate-orb-delayed absolute top-[45%] -left-40 h-[420px] w-[420px] rounded-full bg-purple-600/15 blur-[110px]" />
        <div className="animate-orb absolute bottom-0 -right-32 h-[380px] w-[380px] rounded-full bg-cyan-500/15 blur-[110px]" />
        {SPARKS.map((spark, i) => (
          <span
            key={i}
            style={{ top: spark.top, left: spark.left, animationDelay: spark.delay }}
            className={`animate-twinkle absolute rounded-full bg-cyan-300/70 ${spark.size}`}
          />
        ))}
      </div>

      <Navbar />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8 lg:px-10">
        <main className="space-y-16 sm:space-y-24 lg:space-y-32 pt-24 sm:pt-28">
          <div>
            <Hero />
            <div className="mt-8">
              <SkillTicker />
            </div>
          </div>
          <About />
          <Technologies />
          <Skills />
          <Experience />
          <Project />
          <Contact />
        </main>
      </div>

      {/* Footer */}
      <footer className="relative z-10 mt-16 border-t border-white/[0.06] py-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-neutral-500">
          <p className="inline-flex items-center gap-1.5 flex-wrap justify-center">
            &copy; {new Date().getFullYear()}{" "}
            <span className="text-neutral-300 font-medium">Anjali Sharma</span>. Crafted with
            <FaHeart className="text-pink-400 text-xs" /> using React, Tailwind &amp; Framer Motion.
          </p>
          <div className="flex items-center gap-4 text-lg">
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-white hover:-translate-y-0.5 transition-all"
            >
              <FaGithub />
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-cyan-400 hover:-translate-y-0.5 transition-all"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
