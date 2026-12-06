import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative pt-10 pb-8 overflow-hidden">
      {/* Top Gradient Separator */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-blue to-transparent opacity-60" />

      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center">
        {/* Top Row: Logo, Nav & Socials */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <a
            href="#home"
            className="text-lg font-bold font-mono text-slate-200 flex items-center gap-1"
          >
            <span className="text-neon-pink">&lt;</span>
            <span>ANG WEI LONG</span>
            <span className="text-neon-blue">/&gt;</span>
          </a>

          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-sm font-medium text-slate-400">
            <a href="#home" className="hover:text-neon-pink transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-neon-pink transition-colors">
              About
            </a>
            <a
              href="#skills"
              className="hover:text-neon-pink transition-colors"
            >
              Skills
            </a>
            <a
              href="#projects"
              className="hover:text-neon-pink transition-colors"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="hover:text-neon-pink transition-colors"
            >
              Contact
            </a>
          </div>

          <div className="flex gap-5">
            <a
              href="https://github.com/wlong0711"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-400 hover:text-neon-pink hover:scale-110 transition-all"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/angweilong/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 hover:text-neon-pink hover:scale-110 transition-all"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href="mailto:weilong02@gmail.com"
              aria-label="Email"
              className="text-slate-400 hover:text-neon-pink hover:scale-110 transition-all"
            >
              <FaEnvelope size={20} />
            </a>
          </div>
        </div>

        {/* Bottom Row: Copyright */}
        <div className="w-full border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400 gap-2">
          <p>&copy; {new Date().getFullYear()} Ang Wei Long. All rights reserved.</p>
          <p>Designed &amp; Built with React &amp; Tailwind</p>
        </div>
      </div>
    </footer>
  );
}
