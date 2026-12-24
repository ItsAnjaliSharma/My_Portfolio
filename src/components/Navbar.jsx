import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logo_as.png";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { CONTACT } from "../constants";

const NAV_LINKS = [
  { id: "about", label: "About", href: "#about" },
  { id: "technologies", label: "Tech", href: "#technologies" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "contact", label: "Connect", href: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 180;
      let current = "";
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-4 pt-3 sm:pt-4">
      <nav
        className={`mx-auto max-w-6xl rounded-2xl border backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? "border-white/[0.12] bg-[#0a0a14]/88 shadow-xl shadow-black/35"
            : "border-white/[0.08] bg-[#0a0a12]/65 shadow-lg shadow-black/20"
        }`}
      >
        <div className="flex items-center justify-between px-3.5 sm:px-5 py-2.5 sm:py-3">
          {/* Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <img
              src={logo}
              alt="Anjali Sharma logo"
              className="h-9 w-9 rounded-lg object-contain ring-1 ring-white/10 group-hover:ring-cyan-400/60 group-hover:scale-105 transition-all"
            />
            <span className="font-display text-sm sm:text-base font-semibold tracking-tight text-white">
              Anjali<span className="text-cyan-400">.dev</span>
            </span>
          </a>

          {/* Desktop Links with Animated Active Indicator */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive ? "text-white" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-white/[0.09] border border-cyan-400/30"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Social Icons + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-3 text-lg text-neutral-400">
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-[#0A66C2] hover:-translate-y-0.5 transition-all"
              >
                <FaLinkedin />
              </a>
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-white hover:-translate-y-0.5 transition-all"
              >
                <FaGithub />
              </a>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-pink-400 hover:-translate-y-0.5 transition-all"
              >
                <FaInstagram />
              </a>
            </div>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden rounded-lg p-2 text-neutral-300 hover:bg-white/[0.08] transition-colors"
            >
              {menuOpen ? <HiX className="text-xl" /> : <HiMenuAlt3 className="text-xl" />}
            </button>
          </div>
        </div>

        {/* Animated Mobile Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden border-t border-white/[0.06]"
            >
              <div className="px-4 py-3.5 space-y-1.5">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-sm transition-colors ${
                      activeId === link.id
                        ? "bg-cyan-400/10 text-cyan-300 font-medium"
                        : "text-neutral-300 hover:text-white hover:bg-white/[0.06]"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <div className="flex items-center gap-4 pt-3 border-t border-white/[0.06] text-xl text-neutral-400">
                  <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <FaLinkedin />
                  </a>
                  <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <FaGithub />
                  </a>
                  <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <FaInstagram />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
