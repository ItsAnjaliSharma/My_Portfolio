import { CONTACT } from "../constants";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedin, FaGithub } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="scroll-mt-28 pb-10">
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 24 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/[0.07] via-[#0b0b14] to-purple-600/[0.09] p-8 sm:p-12 text-center"
      >
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-96 rounded-full bg-cyan-500/20 blur-[90px] pointer-events-none" />

        <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-cyan-400">
          Let&apos;s Connect
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
          Get In{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Touch
          </span>
        </h2>
        <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-neutral-400">
          Have an exciting project, role, or collaboration in mind? Feel free to reach out via email, LinkedIn, or GitHub.
        </p>

        {/* Contact Info Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-neutral-300">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
            <FaMapMarkerAlt className="text-cyan-400" />
            {CONTACT.address}
          </span>
          <a
            href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 hover:border-cyan-400/40 transition-colors"
          >
            <FaPhoneAlt className="text-purple-400 text-xs" />
            {CONTACT.phone}
          </a>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 px-7 py-3 text-sm font-semibold text-neutral-950 shadow-lg shadow-cyan-500/20 hover:scale-[1.03] transition-all"
          >
            <FaEnvelope />
            {CONTACT.email}
          </a>
          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#0A66C2]/40 bg-[#0A66C2]/15 px-6 py-3 text-sm font-semibold text-sky-300 hover:bg-[#0A66C2]/25 transition-all"
          >
            <FaLinkedin />
            LinkedIn
          </a>
          <a
            href={CONTACT.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-3 text-sm font-semibold text-white hover:bg-white/[0.1] transition-all"
          >
            <FaGithub />
            GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
