import { useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FaCode } from "react-icons/fa6";
import { HiSparkles } from "react-icons/hi";
import { RiReactjsLine } from "react-icons/ri";
import { SiPython, SiOpenai } from "react-icons/si";
import animatedAvatar from "../assets/animated_avatar.jpg";

const CHARACTER_LINES = [
  { text: "Hi! I'm Anjali — tap me or a skill!", emoji: "👋" },
  { text: "Crafting fast, modern Web & AI apps!", emoji: "⚡" },
  { text: "Always down for cool full-stack builds!", emoji: "🚀" },
  { text: "Powered by clean code & curiosity.", emoji: "✨" },
];

const TECH_PILLS = [
  {
    id: "react",
    label: "React / Next",
    quote: "Building sleek, responsive UIs with React & Next.js!",
    emoji: "⚛️",
    icon: RiReactjsLine,
    iconColor: "text-cyan-400",
    borderClass: "border-cyan-400/35 hover:border-cyan-300/70",
    bgClass: "bg-[#0d111d]/90",
    positionClass: "-left-2 sm:-left-8 top-6 sm:top-8",
    floatY: [-5, 5, -5],
    duration: 3.5,
    delay: 0,
  },
  {
    id: "ai",
    label: "AI & LangChain",
    quote: "Integrating LLMs, RAG & LangChain into real products!",
    emoji: "🧠",
    icon: SiOpenai,
    iconColor: "text-purple-300",
    borderClass: "border-purple-400/35 hover:border-purple-300/70",
    bgClass: "bg-[#120d1d]/90",
    positionClass: "-right-2 sm:-right-8 top-12 sm:top-16",
    floatY: [5, -5, 5],
    duration: 4,
    delay: 0.4,
  },
  {
    id: "fullstack",
    label: "Full-Stack",
    quote: "Architecting APIs & backends with Python, Node & PHP!",
    emoji: "🛠️",
    icon: SiPython,
    iconColor: "text-yellow-400",
    borderClass: "border-yellow-400/35 hover:border-yellow-300/70",
    bgClass: "bg-[#14130d]/90",
    positionClass: "-left-1 sm:-left-6 bottom-14 sm:bottom-16",
    floatY: [-4, 6, -4],
    duration: 3.8,
    delay: 0.8,
  },
];

const AnimatedCharacter = () => {
  const cardRef = useRef(null);
  const [lineIndex, setLineIndex] = useState(0);
  const [customQuote, setCustomQuote] = useState(null);
  const [activePill, setActivePill] = useState(null);
  const [tapCount, setTapCount] = useState(0);

  // 3D tilt motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 220,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 220,
    damping: 20,
  });
  const glareX = useTransform(mouseX, [-0.5, 0.5], ["15%", "85%"]);
  const glareY = useTransform(mouseY, [-0.5, 0.5], ["15%", "85%"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleCharacterTap = () => {
    setCustomQuote(null);
    setActivePill(null);
    setLineIndex((prev) => (prev + 1) % CHARACTER_LINES.length);
    setTapCount((c) => c + 1);
  };

  const handlePillClick = (e, pill) => {
    e.stopPropagation();
    setActivePill(pill.id);
    setCustomQuote({ text: pill.quote, emoji: pill.emoji });
    setTapCount((c) => c + 1);
  };

  const activeSpeech = customQuote || CHARACTER_LINES[lineIndex];

  return (
    <motion.div
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      className="relative w-full lg:w-2/5 flex flex-col items-center justify-center px-2 sm:px-0 pt-10 sm:pt-12"
    >
      {/* Interactive Speech Bubble */}
      <div className="relative z-20 mb-4 h-11 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSpeech.text}
            initial={{ opacity: 0, y: 8, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.94 }}
            transition={{ duration: 0.25 }}
            className="relative inline-flex items-center gap-2 rounded-2xl border border-cyan-400/30 bg-[#0d111d]/95 backdrop-blur-md px-3.5 py-2 text-xs sm:text-sm font-medium text-neutral-100 shadow-lg shadow-cyan-500/10 max-w-[280px] sm:max-w-xs text-center"
          >
            <span className="shrink-0 text-sm">{activeSpeech.emoji}</span>
            <span className="leading-snug">{activeSpeech.text}</span>
            {/* Speech bubble tail */}
            <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rotate-45 border-r border-b border-cyan-400/30 bg-[#0d111d]" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive 3D Character Stage */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: 900 }}
        className="relative flex items-center justify-center"
      >
        {/* Soft Neon Backdrop Glow */}
        <div className="absolute -inset-4 sm:-inset-6 rounded-full bg-gradient-to-tr from-cyan-500/30 via-purple-500/25 to-pink-500/25 blur-3xl animate-pulse pointer-events-none" />

        {/* Subtle Dashed Orbit Ring */}
        <div className="animate-spin-slow absolute -inset-3 sm:-inset-7 rounded-full border border-dashed border-cyan-400/25 pointer-events-none" />

        {/* Tilting & Tappable Avatar Card */}
        <motion.div
          onClick={handleCharacterTap}
          role="button"
          tabIndex={0}
          aria-label="Interactive developer character — click or tap to interact"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCharacterTap();
            }
          }}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          whileTap={{ scale: 0.96 }}
          className="relative cursor-pointer select-none p-[3px] rounded-[2rem] bg-gradient-to-tr from-cyan-400 via-purple-500 to-pink-500 shadow-2xl shadow-purple-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <div className="relative overflow-hidden rounded-[1.85rem] bg-[#0b0b14]">
            {/* Character Image with Subtle Reaction Pulse on Tap */}
            <motion.img
              key={tapCount}
              initial={tapCount > 0 ? { scale: 1.05 } : false}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              src={animatedAvatar}
              alt="Anjali Sharma interactive developer character"
              draggable={false}
              className="w-56 h-56 sm:w-80 sm:h-80 lg:w-[340px] lg:h-[340px] object-cover"
            />

            {/* Dynamic Cursor Glare Overlay */}
            <motion.div
              className="pointer-events-none absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300"
              style={{
                background: useTransform(
                  [glareX, glareY],
                  ([x, y]) =>
                    `radial-gradient(circle at ${x} ${y}, rgba(34,211,238,0.18), transparent 55%)`
                ),
              }}
            />

            {/* Bottom Gradient Overlay Badge (Clean, No Overlap) */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3 sm:p-4 flex items-center justify-center">
              <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/15 bg-black/60 backdrop-blur-md px-3 sm:px-3.5 py-1 text-[11px] sm:text-xs font-medium text-neutral-200">
                <FaCode className="text-cyan-400 shrink-0" />
                Building scalable Web &amp; AI apps
              </span>
            </div>
          </div>
        </motion.div>

        {/* Interactive Floating Tech Pills */}
        {TECH_PILLS.map((pill) => {
          const Icon = pill.icon;
          const isSelected = activePill === pill.id;
          return (
            <motion.button
              key={pill.id}
              type="button"
              onClick={(e) => handlePillClick(e, pill)}
              animate={{ y: pill.floatY }}
              transition={{
                duration: pill.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: pill.delay,
              }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              className={`absolute z-20 ${pill.positionClass} flex items-center gap-1.5 sm:gap-2 rounded-xl border ${
                isSelected
                  ? "border-cyan-300 ring-2 ring-cyan-400/30"
                  : pill.borderClass
              } ${pill.bgClass} backdrop-blur-md px-2.5 py-1.5 sm:px-3 sm:py-2 shadow-lg cursor-pointer transition-colors`}
            >
              <Icon className={`text-base sm:text-xl ${pill.iconColor}`} />
              <span className="text-[11px] sm:text-xs font-semibold text-white whitespace-nowrap">
                {pill.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Subtle Interaction Hint */}
      <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-mono-code text-neutral-500">
        <HiSparkles className="text-cyan-400/80" />
        Tap character or badges to interact
      </p>
    </motion.div>
  );
};

export default AnimatedCharacter;
