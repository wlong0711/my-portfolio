import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { title: "Home", href: "#home", id: "home" },
  { title: "About", href: "#about", id: "about" },
  { title: "Skills", href: "#skills", id: "skills" },
  { title: "Projects", href: "#projects", id: "projects" },
  { title: "Contact", href: "#contact", id: "contact" },
];

const RESUME_URL =
  "https://drive.google.com/file/d/1qpJ1vvJKeC8kuZkj3xxI0jrEFOdHKB3Y/view?usp=sharing";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = "home";

      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0a0a12]/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#home"
          className="text-lg sm:text-xl font-bold font-mono tracking-tight flex items-center gap-1 group"
        >
          <span className="text-neon-pink">&lt;</span>
          <span className="text-white group-hover:text-neon-pink transition-colors">
            ANG WEI LONG
          </span>
          <span className="text-neon-blue">/&gt;</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative text-sm tracking-wide font-medium transition-colors duration-300 ${
                  isActive
                    ? "text-neon-pink"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {link.title}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-1.5 h-0.5 rounded-full bg-gradient-to-r from-neon-blue to-neon-pink" />
                )}
              </a>
            );
          })}

          {/* Resume CTA */}
          <motion.a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="px-5 py-2 rounded-lg bg-gradient-to-r from-neon-blue to-neon-pink text-white font-bold text-xs tracking-wider uppercase shadow-[0_0_18px_rgba(168,85,247,0.35)] hover:shadow-[0_0_24px_rgba(56,189,248,0.45)] transition-shadow"
          >
            Resume
          </motion.a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden p-2 rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0a0a12]/95 border-b border-white/10 overflow-hidden"
          >
            <ul className="flex flex-col items-center gap-5 py-7">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className={`text-base font-medium transition-colors ${
                        isActive
                          ? "text-neon-pink"
                          : "text-slate-300 hover:text-white"
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.title}
                    </a>
                  </li>
                );
              })}
              <li className="pt-1">
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="inline-block px-6 py-2.5 rounded-lg bg-gradient-to-r from-neon-blue to-neon-pink text-white font-bold text-xs tracking-wider uppercase shadow-[0_0_15px_rgba(168,85,247,0.35)]"
                >
                  Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
