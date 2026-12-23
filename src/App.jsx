import About from "./components/About";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Technologies from "./components/Technologies";
import Skills from "./components/Skills";
import Project from "./components/Project";
import Contact from "./components/Contact";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { CONTACT } from "./constants";

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#06060b] text-neutral-300">
      {/* Ambient Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-grid-pattern opacity-60" />
        <div className="animate-orb absolute -top-32 left-1/2 -translate-x-1/2 h-[520px] w-[780px] rounded-full bg-gradient-to-r from-cyan-500/20 via-purple-600/20 to-pink-500/15 blur-[120px]" />
        <div className="animate-orb-delayed absolute top-[45%] -left-40 h-[420px] w-[420px] rounded-full bg-purple-600/15 blur-[110px]" />
        <div className="animate-orb absolute bottom-0 -right-32 h-[380px] w-[380px] rounded-full bg-cyan-500/15 blur-[110px]" />
      </div>

      <Navbar />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <main className="space-y-24 lg:space-y-32 pt-28">
          <Hero />
          <About />
          <Technologies />
          <Skills />
          <Experience />
          <Project />
          <Contact />
        </main>
      </div>

      {/* Footer */}
      <footer className="mt-16 border-t border-white/[0.06] py-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-neutral-500">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            <span className="text-neutral-300 font-medium">Anjali Sharma</span>. Built with React, Tailwind &amp; Framer Motion.
          </p>
          <div className="flex items-center gap-4 text-lg">
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-white transition-colors"
            >
              <FaGithub />
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-cyan-400 transition-colors"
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
