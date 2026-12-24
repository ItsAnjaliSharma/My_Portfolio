import { RiReactjsLine } from "react-icons/ri";
import { TbBrandNextjs } from "react-icons/tb";
import {
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiPhp,
  SiPython,
  SiTypescript,
  SiFirebase,
  SiDocker,
  SiGit,
  SiGooglecloud,
  SiOpenai,
  SiLaravel,
  SiRedis,
} from "react-icons/si";
import { FaNodeJs } from "react-icons/fa";
import { motion } from "framer-motion";

const TECH_STACK = [
  { name: "React.js", icon: RiReactjsLine, color: "text-cyan-400", duration: 2.6 },
  { name: "Next.js", icon: TbBrandNextjs, color: "text-white", duration: 3.1 },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-400", duration: 2.9 },
  { name: "Node.js", icon: FaNodeJs, color: "text-emerald-400", duration: 2.4 },
  { name: "PHP", icon: SiPhp, color: "text-indigo-400", duration: 3.4 },
  { name: "Laravel", icon: SiLaravel, color: "text-rose-400", duration: 3.0 },
  { name: "Python", icon: SiPython, color: "text-yellow-400", duration: 3.2 },
  { name: "Tailwind", icon: SiTailwindcss, color: "text-teal-400", duration: 2.8 },
  { name: "MongoDB", icon: SiMongodb, color: "text-green-500", duration: 3.6 },
  { name: "MySQL", icon: SiMysql, color: "text-sky-400", duration: 3.3 },
  { name: "Redis", icon: SiRedis, color: "text-red-400", duration: 2.7 },
  { name: "Firebase", icon: SiFirebase, color: "text-amber-400", duration: 3.1 },
  { name: "Git", icon: SiGit, color: "text-orange-500", duration: 2.5 },
  { name: "Docker", icon: SiDocker, color: "text-blue-400", duration: 3.5 },
  { name: "GCP", icon: SiGooglecloud, color: "text-sky-300", duration: 3.0 },
  { name: "AI / LLM", icon: SiOpenai, color: "text-emerald-300", duration: 2.9 },
];

const Technologies = () => {
  return (
    <section id="technologies" className="scroll-mt-24 sm:scroll-mt-28">
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 24 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 sm:mb-14"
      >
        <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-cyan-400">
          Core Toolkit
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
          Technologies I{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Work With
          </span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
        {TECH_STACK.map(({ name, icon: Icon, color, duration }, index) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.03 }}
          >
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{
                duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: (index % 4) * 0.25,
              }}
              className="glass-card rounded-2xl p-3.5 sm:p-4 flex flex-col items-center justify-center gap-2 sm:gap-2.5 h-full group"
            >
              <Icon className={`text-3xl sm:text-4xl ${color} group-hover:scale-110 transition-transform duration-300`} />
              <span className="text-xs font-medium text-neutral-400 group-hover:text-white transition-colors">
                {name}
              </span>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Technologies;
