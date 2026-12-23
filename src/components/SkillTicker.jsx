const TICKER_SKILLS = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express.js",
  "PHP & Laravel",
  "Python",
  "LangChain",
  "Google Gemini API",
  "OpenAI",
  "MongoDB",
  "MySQL",
  "Redis",
  "Firebase",
  "Google Cloud Run",
  "Docker",
  "Tailwind CSS",
  "Git & GitHub",
];

const SkillTicker = () => {
  const items = [...TICKER_SKILLS, ...TICKER_SKILLS];

  return (
    <div className="relative w-full overflow-hidden py-4 my-2">
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#06060b] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#06060b] to-transparent z-10" />

      <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
        {items.map((skill, idx) => (
          <span
            key={`${skill}-${idx}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-1.5 text-xs sm:text-sm font-medium text-neutral-300 whitespace-nowrap hover:border-cyan-400/40 hover:text-cyan-200 transition-colors"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400" />
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillTicker;
