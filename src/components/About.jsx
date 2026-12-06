import { motion } from "framer-motion";
import { FaGraduationCap, FaBriefcase, FaTrophy } from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className="py-20 relative scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl md:text-5xl font-bold text-center mb-14 text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-pink"
        >
          About Me
        </motion.h2>

        <div className="space-y-8">
          {/* 1. FULL-WIDTH EXPERIENCE CARD */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-glass backdrop-blur-lg border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-neon-pink/35 transition-colors"
          >
            <div className="flex items-center gap-4 mb-7">
              <div className="p-3 bg-neon-pink/10 border border-neon-pink/20 rounded-xl text-neon-pink text-xl">
                <FaBriefcase />
              </div>
              <h3 className="text-2xl font-bold text-white">Experience</h3>
            </div>

            <div className="relative border-l border-white/20 pl-6 ml-2 space-y-8">
              <div className="relative">
                <span className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 bg-neon-pink rounded-full shadow-[0_0_12px_var(--color-neon-pink)]" />
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h4 className="text-lg sm:text-xl text-white font-semibold">
                    Junior Software Engineer
                  </h4>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-neon-pink">
                    Wincom IT Solutions Sdn Bhd &middot; Mar 2026 - Present
                  </span>
                </div>
                <ul className="list-disc list-outside text-slate-300 text-sm space-y-1.5 ml-4 leading-relaxed">
                  <li>
                    Maintain and enhance Windows-based accounting applications
                    using C#/.NET, SQL Server, Crystal Reports.
                  </li>
                  <li>
                    Develop and troubleshoot Blazor Web accounting features
                    using C#/.NET, Entity Framework Core, SQL Server, and
                    DevExpress.
                  </li>
                  <li>
                    Modify SQL queries, views and stored procedures;
                    troubleshoot data discrepancies across AR, AP, GL, and Cash
                    Book modules.
                  </li>
                  <li>
                    Customize financial reports using Crystal Reports and
                    DevExpress XtraReports to meet business requirements.
                  </li>
                  <li>
                    Leverage AI and MSSQL MCP for database investigation and
                    root-cause analysis; optimize SQL query performance from
                    approximately 90 seconds to 3 seconds through indexing.
                  </li>
                </ul>
              </div>

              <div className="relative">
                <span className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 bg-neon-blue rounded-full shadow-[0_0_12px_var(--color-neon-blue)]" />
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h4 className="text-lg sm:text-xl text-white font-semibold">
                    Industrial Trainee (Internship)
                  </h4>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-neon-blue">
                    Venture Technocom System Sdn Bhd &middot; Oct 2024 - Jan 2025
                  </span>
                </div>
                <ul className="list-disc list-outside text-slate-300 text-sm space-y-1.5 ml-4 leading-relaxed">
                  <li>
                    Analyzed and simulated production workflows within the
                    Manufacturing Execution System (MES) test environment to
                    understand routing processes and work order lifecycles.
                  </li>
                  <li>
                    Assist senior engineers in providing on-site technical
                    support and hardware troubleshooting.
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* 2. BALANCED TWO-COLUMN ROW: EDUCATION & ACHIEVEMENTS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-glass backdrop-blur-lg border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-neon-blue/35 transition-colors"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-neon-blue/10 border border-neon-blue/20 rounded-xl text-neon-blue text-xl">
                  <FaGraduationCap />
                </div>
                <h3 className="text-2xl font-bold text-white">Education</h3>
              </div>

              <div className="space-y-5">
                <div>
                  <h4 className="text-lg text-white font-semibold">
                    Bachelor of Computer Science (Software Engineering) with
                    Honours
                  </h4>
                  <p className="text-neon-pink font-mono text-xs mt-1">
                    Universiti Teknologi Malaysia &middot; Oct 2021 - Nov 2025
                  </p>
                  <p className="text-slate-300 text-sm mt-2">
                    First Class Honours |{" "}
                    <span className="text-white font-bold">CGPA: 3.75</span>
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <h4 className="text-base text-slate-200 font-semibold">
                    Foundation in Physical Science
                  </h4>
                  <p className="text-neon-pink font-mono text-xs mt-1">
                    UTM SPACE &middot; 2020 - 2021
                  </p>
                  <p className="text-slate-300 text-sm mt-1">CGPA: 3.80</p>
                </div>
              </div>
            </motion.div>

            {/* Achievements Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-glass backdrop-blur-lg border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-white/25 transition-colors"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-amber-500/10 border border-amber-400/20 rounded-xl text-amber-400 text-xl">
                  <FaTrophy />
                </div>
                <h3 className="text-2xl font-bold text-white">Achievements</h3>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <h4 className="text-neon-blue font-bold text-sm">
                    7th Place - Innovation &amp; Usability
                  </h4>
                  <p className="text-slate-200 text-sm mt-1">
                    Application Development Showcase @STARTUP&apos;24
                  </p>
                  <p className="text-slate-400 text-xs mt-1">
                    RecycleGo Project
                  </p>
                </div>

                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <h4 className="text-neon-pink font-bold text-sm">
                    Top 10 Finalist
                  </h4>
                  <p className="text-slate-200 text-sm mt-1">
                    Symposium Iskandar Puteri Low Carbon
                  </p>
                  <p className="text-slate-400 text-xs mt-1">
                    Environmental Monitoring System
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
