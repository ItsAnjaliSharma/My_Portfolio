import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaExternalLinkAlt } from "react-icons/fa";
import { SKILLS, PROFILE_HIGHLIGHTS } from "../constants";

const FILTERS = [
  { id: "all", label: "All Skills" },
  { id: "github", label: "GitHub Stack" },
  { id: "linkedin", label: "LinkedIn Highlights" },
  { id: "ai", label: "AI & Cloud" },
];

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredSkills =
    activeFilter === "all"
      ? SKILLS
      : SKILLS.filter(
          (group) =>
            group.filterKey === activeFilter ||
            (activeFilter === "github" && group.source.includes("GitHub")) ||
            (activeFilter === "linkedin" && group.source.includes("LinkedIn"))
        );

  return (
    <section id="skills" className="scroll-mt-24 sm:scroll-mt-28 overflow-hidden">
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 24 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 sm:mb-12"
      >
        <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-cyan-400">
          GitHub &amp; LinkedIn Spotlight
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
          Skills &amp;{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Expertise
          </span>
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-neutral-400">
          A curated overview of my technical strengths highlighted across my GitHub builds and LinkedIn profile.
        </p>
      </motion.div>

      {/* Featured GitHub & LinkedIn Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-10 sm:mb-12">
        {/* GitHub Highlight Card */}
        <motion.a
          href={PROFILE_HIGHLIGHTS.github.url}
          target="_blank"
          rel="noopener noreferrer"
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -24 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-2xl p-4 sm:p-6 group flex flex-col justify-between gap-4 border-white/10 hover:border-purple-400/40"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-white/[0.08] flex items-center justify-center text-2xl text-white">
                  <FaGithub />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                    {PROFILE_HIGHLIGHTS.github.platform}
                    <FaExternalLinkAlt className="text-xs text-neutral-500 group-hover:text-purple-400 transition-colors" />
                  </h3>
                  <p className="font-mono-code text-xs text-purple-300">
                    {PROFILE_HIGHLIGHTS.github.handle}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-purple-500/15 border border-purple-400/25 px-3 py-1 text-[11px] font-medium text-purple-300">
                Code &amp; OSS
              </span>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed mb-4">
              {PROFILE_HIGHLIGHTS.github.summary}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {PROFILE_HIGHLIGHTS.github.featuredSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-purple-500/10 border border-purple-400/20 px-3 py-1 text-xs font-medium text-purple-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.a>

        {/* LinkedIn Highlight Card */}
        <motion.a
          href={PROFILE_HIGHLIGHTS.linkedin.url}
          target="_blank"
          rel="noopener noreferrer"
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 24 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-2xl p-4 sm:p-6 group flex flex-col justify-between gap-4 border-white/10 hover:border-sky-400/40"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-[#0A66C2]/20 flex items-center justify-center text-2xl text-sky-400">
                  <FaLinkedin />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                    {PROFILE_HIGHLIGHTS.linkedin.platform}
                    <FaExternalLinkAlt className="text-xs text-neutral-500 group-hover:text-sky-400 transition-colors" />
                  </h3>
                  <p className="font-mono-code text-xs text-sky-300">
                    {PROFILE_HIGHLIGHTS.linkedin.handle}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-sky-500/15 border border-sky-400/25 px-3 py-1 text-[11px] font-medium text-sky-300">
                Career Skills
              </span>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed mb-4">
              {PROFILE_HIGHLIGHTS.linkedin.summary}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {PROFILE_HIGHLIGHTS.linkedin.featuredSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-sky-500/10 border border-sky-400/20 px-3 py-1 text-xs font-medium text-sky-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.a>
      </div>

      {/* Interactive Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-all ${
                isActive
                  ? "bg-gradient-to-r from-cyan-400 to-purple-500 text-neutral-950 font-semibold shadow-md shadow-cyan-500/20"
                  : "border border-white/10 bg-white/[0.03] text-neutral-400 hover:text-white hover:border-white/25"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Detailed Skill Category Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {filteredSkills.map((skillGroup, index) => (
          <motion.div
            key={skillGroup.category}
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="glass-card rounded-2xl p-4 sm:p-6 flex flex-col gap-4"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-white">
                {skillGroup.category}
              </h3>
              <div className="flex items-center gap-1.5 shrink-0">
                {skillGroup.source.includes("GitHub") && (
                  <span
                    title="Highlighted on GitHub"
                    className="inline-flex items-center gap-1 rounded-full bg-purple-500/15 border border-purple-400/25 px-2 py-0.5 text-[10px] font-medium text-purple-300"
                  >
                    <FaGithub /> GH
                  </span>
                )}
                {skillGroup.source.includes("LinkedIn") && (
                  <span
                    title="Highlighted on LinkedIn"
                    className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 border border-sky-400/25 px-2 py-0.5 text-[10px] font-medium text-sky-300"
                  >
                    <FaLinkedin /> IN
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {skillGroup.technologies.map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ scale: 1.05 }}
                  className="rounded-lg bg-white/[0.05] border border-white/[0.07] px-3 py-1.5 text-xs font-medium text-neutral-300 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200 transition-colors cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
