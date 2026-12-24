import { PROJECTS, CONTACT } from "../constants";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Project = () => {
  return (
    <section id="projects" className="scroll-mt-24 sm:scroll-mt-28">
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 24 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 sm:mb-14"
      >
        <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-cyan-400">
          Selected Builds
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
          Featured{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Projects
          </span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {PROJECTS.map((project, index) => (
          <motion.article
            key={project.title}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 24 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="glass-card rounded-2xl overflow-hidden group flex flex-col"
          >
            {/* Thumbnail */}
            <div className="relative h-44 sm:h-52 overflow-hidden bg-neutral-900">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090912] via-transparent to-transparent opacity-80" />
              <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-black/60 backdrop-blur-md px-3 py-1 text-[11px] font-medium text-cyan-300">
                {project.tag}
              </span>
            </div>

            {/* Body */}
            <div className="p-4 sm:p-6 flex flex-col flex-1 justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    <FaExternalLinkAlt className="text-sm" />
                  </a>
                </div>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-white/[0.05] border border-white/[0.08] px-2.5 py-1 text-xs font-medium text-neutral-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* View More CTA */}
      <div className="mt-10 text-center">
        <a
          href={CONTACT.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-2.5 text-sm font-medium text-white hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-all"
        >
          <FaGithub className="text-base" />
          Explore More on GitHub
        </a>
      </div>
    </section>
  );
};

export default Project;
