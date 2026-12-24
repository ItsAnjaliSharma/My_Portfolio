import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaLocationDot,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaCopy,
  FaCheck,
  FaPaperPlane,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import { CONTACT } from "../constants";

const TOPICS = ["Full-Time Role", "Freelance Project", "Collaboration", "Just Say Hi"];

const SOCIAL_CARDS = [
  {
    name: "LinkedIn",
    handle: "Connect professionally",
    href: CONTACT.linkedin,
    icon: FaLinkedin,
    accent: "hover:border-[#0A66C2]/60 hover:bg-[#0A66C2]/10",
    iconColor: "text-sky-400",
  },
  {
    name: "GitHub",
    handle: "@ItsAnjaliSharma",
    href: CONTACT.github,
    icon: FaGithub,
    accent: "hover:border-purple-400/60 hover:bg-purple-500/10",
    iconColor: "text-white",
  },
  {
    name: "Instagram",
    handle: "@_im.anji",
    href: CONTACT.instagram,
    icon: FaInstagram,
    accent: "hover:border-pink-400/60 hover:bg-pink-500/10",
    iconColor: "text-pink-400",
  },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[${selectedTopic}] Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Hi Anjali,\n\n${formData.message}\n\n— ${formData.name}\n(${formData.email})`
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3500);
  };

  return (
    <section id="contact" className="scroll-mt-24 sm:scroll-mt-28 pb-10 sm:pb-12">
      {/* Header */}
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 24 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 sm:mb-14"
      >
        <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-cyan-400">
          Let&apos;s Connect
        </span>
        <h2 className="mt-2 text-3xl sm:text-5xl font-bold text-white">
          Let&apos;s Build Something{" "}
          <span className="animate-gradient-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Amazing
          </span>
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-neutral-400">
          Whether you&apos;re hiring for a full-stack role, planning a web or AI project, or just want to network — my inbox is always open.
        </p>
      </motion.div>

      {/* Main Connect Grid */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/[0.06] via-[#090912]/90 to-purple-600/[0.08] p-4 sm:p-8 lg:p-10">
        <div className="absolute -top-24 left-1/4 h-56 w-56 rounded-full bg-cyan-500/15 blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-24 right-1/4 h-56 w-56 rounded-full bg-purple-500/15 blur-[100px] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10">
          {/* Left Column: Direct Details & Social Cards */}
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -24 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              {/* Live Availability Pill */}
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                Usually replies within 24 hours
              </div>

              {/* Copy Email Card */}
              <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-10 w-10 shrink-0 rounded-xl bg-cyan-500/15 border border-cyan-400/25 flex items-center justify-center text-cyan-400">
                    <FaEnvelope />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-neutral-500">Email</p>
                    <p className="text-sm font-medium text-white truncate">{CONTACT.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-neutral-200 hover:border-cyan-400/50 hover:text-cyan-300 transition-all"
                >
                  {copied ? (
                    <>
                      <FaCheck className="text-emerald-400" /> Copied
                    </>
                  ) : (
                    <>
                      <FaCopy /> Copy
                    </>
                  )}
                </button>
              </div>

              {/* Phone & Location Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
                <a
                  href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`}
                  className="glass-card rounded-2xl p-4 flex items-center gap-3"
                >
                  <div className="h-10 w-10 shrink-0 rounded-xl bg-purple-500/15 border border-purple-400/25 flex items-center justify-center text-purple-300">
                    <FaPhone className="text-sm" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-neutral-500">Phone</p>
                    <p className="text-sm font-medium text-white">{CONTACT.phone}</p>
                  </div>
                </a>

                <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
                  <div className="h-10 w-10 shrink-0 rounded-xl bg-pink-500/15 border border-pink-400/25 flex items-center justify-center text-pink-300">
                    <FaLocationDot className="text-sm" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-neutral-500">Based In</p>
                    <p className="text-sm font-medium text-white">Bareilly, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Connect Grid */}
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-neutral-500 mb-3 font-mono-code">
                Find Me Online
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                {SOCIAL_CARDS.map(({ name, handle, href, icon: Icon, accent, iconColor }) => (
                  <motion.a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3 }}
                    className={`rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 flex items-center justify-between gap-2 transition-all group ${accent}`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className={`text-lg shrink-0 ${iconColor}`} />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white">{name}</p>
                        <p className="text-[11px] text-neutral-400 truncate">{handle}</p>
                      </div>
                    </div>
                    <FaArrowUpRightFromSquare className="text-[10px] text-neutral-500 group-hover:text-white transition-colors shrink-0" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Quick Message Form */}
          <motion.form
            onSubmit={handleSubmit}
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 24 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-black/30 backdrop-blur-md p-4 sm:p-7 flex flex-col gap-4 sm:gap-5"
          >
            <div>
              <h3 className="font-display text-xl font-bold text-white">Send a Quick Message</h3>
              <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                Pick a topic and write a note — it opens your mail app pre-filled to send.
              </p>
            </div>

            {/* Topic Pills */}
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((topic) => {
                const active = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                      active
                        ? "bg-gradient-to-r from-cyan-400 to-purple-500 text-neutral-950 font-semibold shadow-sm shadow-cyan-500/20"
                        : "border border-white/10 bg-white/[0.03] text-neutral-300 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-neutral-400 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-400 mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="alex@example.com"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-400 mb-1.5">
                Message
              </label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me about your project, role, or idea..."
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
              />
            </div>

            {/* Submit Button & Confirmation */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 px-7 py-3 text-sm font-semibold text-neutral-950 shadow-lg shadow-cyan-500/20 hover:shadow-purple-500/30 transition-all"
              >
                <FaPaperPlane className="text-xs" />
                Send Message
              </motion.button>

              <AnimatePresence>
                {submitted && (
                  <motion.span
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300"
                  >
                    <FaCheck /> Opening your mail client…
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
