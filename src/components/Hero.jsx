import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedin, FaArrowRight } from "react-icons/fa";
import { HERO_CONTENT, HERO_ROLES, CONTACT } from "../constants";
import AnimatedCharacter from "./AnimatedCharacter";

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

        {/* Right Interactive Character Showcase */}
        <AnimatedCharacter />
      </div>
    </section>
  );
};

export default Hero;
