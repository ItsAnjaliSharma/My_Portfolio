import { EXPERIENCES } from "../constants";
import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

const Experience = () => {
  return (
    <section id="experience" className="scroll-mt-24 sm:scroll-mt-28 overflow-hidden">
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 24 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 sm:mb-14"
      >
        <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-cyan-400">
          Career Journey
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
          Work{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Experience
          </span>
        </h2>
      </motion.div>

      <div className="relative max-w-3xl mx-auto">
        {/* Vertical Timeline Line */}
        <div className="absolute left-3 sm:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-400/60 via-purple-500/40 to-transparent" />

        <div className="space-y-6 sm:space-y-8">
          {EXPERIENCES.map((experience, index) => (
            <motion.div
              key={experience.company}
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 24 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-9 sm:pl-16"
            >
              {/* Glowing Node */}
              <div className="absolute left-[5px] sm:left-[17px] top-6 h-4 w-4 rounded-full bg-[#06060b] border-2 border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.65)]" />

              <div className="glass-card rounded-2xl p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {experience.role}
                    </h3>
                    <p className="inline-flex items-center gap-2 text-sm text-purple-300 font-medium mt-0.5">
                      <FaBriefcase className="text-xs" />
                      {experience.company}
                    </p>
                  </div>
                  <span className="font-mono-code rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-xs text-neutral-300">
                    {experience.year}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-neutral-400 leading-relaxed mb-4">
                  {experience.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-purple-500/10 border border-purple-400/20 px-2.5 py-1 text-xs font-medium text-purple-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
