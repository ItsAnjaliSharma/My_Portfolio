import aboutImg from "../assets/about_image.png";
import { ABOUT_TEXT, ABOUT_HIGHLIGHTS } from "../constants";
import { motion } from "framer-motion";
import { FaLayerGroup, FaBrain, FaCloud } from "react-icons/fa";

const ICONS = [FaLayerGroup, FaBrain, FaCloud];

const About = () => {
  return (
    <section id="about" className="scroll-mt-24 sm:scroll-mt-28 overflow-hidden">
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 24 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 sm:mb-14"
      >
        <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-cyan-400">
          Get To Know Me
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
          About <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Me</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Image Column */}
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -30 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative group w-full max-w-md">
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-cyan-500/20 to-purple-600/20 blur-2xl opacity-70 group-hover:opacity-100 transition-opacity" />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b14] p-2">
              <img
                src={aboutImg}
                alt="Developer workspace illustration"
                className="w-full h-auto rounded-xl object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
          </div>
        </motion.div>

        {/* Text & Highlights Column */}
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 30 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-6"
        >
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
            {ABOUT_TEXT}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <div
                  key={item.title}
                  className="glass-card rounded-2xl p-4 flex flex-col gap-2"
                >
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center text-cyan-400">
                    <Icon className="text-lg" />
                  </div>
                  <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
