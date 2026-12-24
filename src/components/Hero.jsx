import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedin, FaArrowRight, FaCode } from "react-icons/fa";
import { RiReactjsLine } from "react-icons/ri";
import { SiPython, SiOpenai } from "react-icons/si";
import { HERO_CONTENT, HERO_ROLES, CONTACT } from "../constants";
import animatedAvatar from "../assets/animated_avatar.jpg";

const fadeUp = (delay = 0) => ({
  hidden: { y: 24, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { delay, duration: 0.6, ease: "easeOut" },
  },
});

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-4 sm:py-6 lg:py-12">
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 sm:gap-14 lg:gap-12">
        {/* Left Content */}
        <div className="w-full lg:w-3/5 flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Status Badge */}
          <motion.div
            variants={fadeUp(0)}
            initial="hidden"
            animate="visible"
            className="mb-5 sm:mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-medium text-cyan-300"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="truncate sm:whitespace-normal">
              Open to Full-Stack &amp; AI Opportunities · Bareilly, India
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={fadeUp(0.15)}
            initial="hidden"
            animate="visible"
            className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]"
          >
            Hi, I&apos;m{" "}
            <span className="animate-gradient-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Anjali Sharma
            </span>
          </motion.h1>

          {/* Animated Cycling Role */}
          <div className="mt-4 h-10 sm:h-12 flex items-center justify-center lg:justify-start overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={HERO_ROLES[roleIndex]}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="font-mono-code text-lg sm:text-2xl font-medium text-cyan-300/90"
              >
                &lt; {HERO_ROLES[roleIndex]} /&gt;
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Bio */}
          <motion.p
            variants={fadeUp(0.3)}
            initial="hidden"
            animate="visible"
            className="mt-6 max-w-xl text-base sm:text-lg text-neutral-400 leading-relaxed"
          >
            {HERO_CONTENT}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp(0.45)}
            initial="hidden"
            animate="visible"
            className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 w-full sm:w-auto"
          >
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 px-6 sm:px-7 py-2.5 sm:py-3 text-sm font-semibold text-neutral-950 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 hover:scale-[1.03] transition-all"
            >
              Hire Me
              <FaArrowRight className="text-xs group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-semibold text-white hover:border-white/30 hover:bg-white/[0.08] transition-all"
            >
              <FaGithub className="text-base" />
              GitHub
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0A66C2]/40 bg-[#0A66C2]/10 px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-semibold text-sky-300 hover:bg-[#0A66C2]/20 hover:border-[#0A66C2]/70 transition-all"
            >
              <FaLinkedin className="text-base" />
              LinkedIn
            </a>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            variants={fadeUp(0.6)}
            initial="hidden"
            animate="visible"
            className="mt-8 sm:mt-10 grid grid-cols-3 gap-2 sm:gap-8 border-t border-white/[0.08] pt-6 w-full max-w-md lg:max-w-lg"
          >
            <div>
              <p className="font-display text-xl sm:text-3xl font-bold text-white">2+</p>
              <p className="text-[11px] sm:text-sm text-neutral-500">Years Experience</p>
            </div>
            <div>
              <p className="font-display text-xl sm:text-3xl font-bold text-white">6+</p>
              <p className="text-[11px] sm:text-sm text-neutral-500">Skill Domains</p>
            </div>
            <div>
              <p className="font-display text-xl sm:text-3xl font-bold text-white">AI + Web</p>
              <p className="text-[11px] sm:text-sm text-neutral-500">Full-Stack Focus</p>
            </div>
          </motion.div>
        </div>

        {/* Right Animated Avatar Showcase */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative w-full lg:w-2/5 flex justify-center px-2 sm:px-0"
        >
          <div className="relative flex items-center justify-center">
            {/* Soft Neon Backdrop Glow */}
            <div className="absolute -inset-4 sm:-inset-6 rounded-full bg-gradient-to-tr from-cyan-500/30 via-purple-500/25 to-pink-500/25 blur-3xl animate-pulse" />

            {/* Subtle Dashed Orbit Ring */}
            <div className="animate-spin-slow absolute -inset-3 sm:-inset-7 rounded-full border border-dashed border-cyan-400/25 pointer-events-none" />

            {/* Floating Avatar Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative p-[3px] rounded-[2rem] bg-gradient-to-tr from-cyan-400 via-purple-500 to-pink-500 shadow-2xl shadow-purple-500/20"
            >
              <div className="relative overflow-hidden rounded-[1.85rem] bg-[#0b0b14]">
                <img
                  src={animatedAvatar}
                  alt="Anjali Sharma animated developer avatar"
                  className="w-56 h-56 sm:w-80 sm:h-80 lg:w-[340px] lg:h-[340px] object-cover transition-transform duration-700 hover:scale-105"
                />
                {/* Bottom Gradient Overlay Badge */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3 sm:p-4 flex items-center justify-center">
                  <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/15 bg-black/50 backdrop-blur-md px-3 sm:px-3.5 py-1 text-[11px] sm:text-xs font-medium text-neutral-200">
                    <FaCode className="text-cyan-400 shrink-0" />
                    Building scalable Web &amp; AI apps
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Floating Tech Pill: React */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-2 sm:-left-8 top-6 sm:top-8 flex items-center gap-1.5 sm:gap-2 rounded-xl border border-cyan-400/30 bg-[#0d111d]/90 backdrop-blur-md px-2.5 py-1.5 sm:px-3 sm:py-2 shadow-lg"
            >
              <RiReactjsLine className="text-base sm:text-xl text-cyan-400" />
              <span className="text-[11px] sm:text-xs font-semibold text-white">React / Next</span>
            </motion.div>

            {/* Floating Tech Pill: AI */}
            <motion.div
              animate={{ y: [6, -6, 6] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="absolute -right-2 sm:-right-8 top-12 sm:top-16 flex items-center gap-1.5 sm:gap-2 rounded-xl border border-purple-400/30 bg-[#120d1d]/90 backdrop-blur-md px-2.5 py-1.5 sm:px-3 sm:py-2 shadow-lg"
            >
              <SiOpenai className="text-base sm:text-lg text-purple-300" />
              <span className="text-[11px] sm:text-xs font-semibold text-white">AI &amp; LangChain</span>
            </motion.div>

            {/* Floating Tech Pill: Python */}
            <motion.div
              animate={{ y: [-5, 7, -5] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="absolute -right-1 sm:-right-6 bottom-6 sm:bottom-8 flex items-center gap-1.5 sm:gap-2 rounded-xl border border-yellow-400/30 bg-[#14130d]/90 backdrop-blur-md px-2.5 py-1.5 sm:px-3 sm:py-2 shadow-lg"
            >
              <SiPython className="text-base sm:text-lg text-yellow-400" />
              <span className="text-[11px] sm:text-xs font-semibold text-white">Full-Stack</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
