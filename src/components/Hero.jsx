import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaArrowDown } from "react-icons/fa";

const coreStack = ["C# / .NET", "Blazor", "SQL Server", "React", "Flutter"];

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center overflow-hidden pt-20 pb-16"
    >
      {/* Background Ambient Glows */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <motion.div
          animate={{
            x: [0, 80, 0],
            y: [0, -40, 0],
            scale: [1, 1.18, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 w-96 h-96 bg-neon-blue opacity-20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -70, 0],
            y: [0, 50, 0],
            scale: [1, 1.25, 1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-16 right-10 w-[460px] h-[460px] bg-neon-pink opacity-15 rounded-full blur-[130px]"
        />
      </div>

      {/* Hero Glass Card */}
      <div className="relative z-10 w-full max-w-4xl px-6">
        <div className="relative overflow-hidden bg-glass backdrop-blur-xl border border-white/10 rounded-3xl p-7 sm:p-10 md:p-12 shadow-2xl">
          {/* Top Accent Hairline */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-neon-blue to-neon-pink opacity-70" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-200 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Junior Software Engineer @ Wincom IT Solutions</span>
            </div>

            <p className="text-neon-pink font-mono text-sm sm:text-base font-medium mb-2">
              Hello, I&apos;m
            </p>

            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold mb-4 text-white tracking-tight">
              Ang Wei Long
            </h1>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-300 mb-5">
              I am a{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-pink font-bold">
                Software Engineer
              </span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed mb-6">
              First Class Honours in Software Engineering (CGPA 3.75) from Universiti
              Teknologi Malaysia. Hands-on experience maintaining and enhancing
              accounting systems across Windows and Blazor web applications.
              Experienced in C#/.NET, SQL Server, financial reporting, and
              AI-assisted database troubleshooting using MSSQL MCP to investigate
              data discrepancies and identify potential root causes.
            </p>

            {/* Core Stack Pills */}
            <div className="flex flex-wrap gap-2 mb-8">
              {coreStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md text-xs font-mono bg-white/5 border border-white/10 text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* CTA Buttons & Social Links */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="px-7 py-3 bg-neon-blue text-white font-bold text-sm rounded-xl hover:brightness-110 transition-all text-center shadow-[0_0_24px_rgba(168,85,247,0.4)]"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-7 py-3 border border-white/20 text-white font-semibold text-sm rounded-xl hover:bg-white/10 transition-all text-center"
              >
                Contact Me
              </a>

              <div className="flex items-center gap-3 sm:ml-2">
                <a
                  href="https://github.com/wlong0711"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-neon-pink/50 transition-colors"
                >
                  <FaGithub size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/in/angweilong/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-neon-pink hover:border-neon-pink/50 transition-colors"
                >
                  <FaLinkedin size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 hover:text-neon-pink transition-colors p-2"
      >
        <FaArrowDown />
      </motion.a>
    </section>
  );
}
