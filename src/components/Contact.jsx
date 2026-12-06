import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaLinkedin,
  FaWhatsapp,
  FaGithub,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 relative flex items-center justify-center overflow-hidden text-white scroll-mt-20"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-pink opacity-5 rounded-full blur-[130px] -z-10" />

      <div className="max-w-6xl w-full px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          {/* Left: Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-glass backdrop-blur-lg border border-white/10 rounded-2xl p-7 sm:p-9 flex flex-col justify-center"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-pink inline-block">
              Let&apos;s Connect!
            </h2>

            <p className="text-slate-300 text-base leading-relaxed mb-8">
              I&apos;m always open to discussing software engineering, .NET and
              web development, or new opportunities to collaborate. Feel free to
              reach out!
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 group">
                <div className="w-11 h-11 flex items-center justify-center bg-white/5 rounded-xl border border-white/10 group-hover:border-neon-pink/50 transition-colors">
                  <FaEnvelope className="text-neon-pink text-lg" />
                </div>
                <a
                  href="mailto:weilong02@gmail.com"
                  className="text-sm sm:text-base text-slate-200 hover:text-white transition-colors font-mono"
                >
                  weilong02@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-11 h-11 flex items-center justify-center bg-white/5 rounded-xl border border-white/10 group-hover:border-neon-blue/50 transition-colors">
                  <FaMapMarkerAlt className="text-neon-blue text-lg" />
                </div>
                <span className="text-sm sm:text-base text-slate-200 font-mono">
                  Johor Bahru, Malaysia
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Social Buttons */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-glass backdrop-blur-lg border border-white/10 rounded-2xl p-7 sm:p-9 flex flex-col justify-center"
          >
            <div className="text-center mb-7">
              <h3 className="text-xl sm:text-2xl font-bold text-neon-pink font-mono">
                Connect With Me
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="https://www.linkedin.com/in/angweilong/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-black/35 border border-white/10 rounded-xl hover:border-neon-pink/60 hover:bg-white/5 transition-all group"
              >
                <FaLinkedin className="text-xl text-slate-400 group-hover:text-neon-pink transition-colors" />
                <span className="font-semibold text-sm text-slate-200 group-hover:text-white">
                  LinkedIn
                </span>
              </a>

              <a
                href="https://github.com/wlong0711"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-black/35 border border-white/10 rounded-xl hover:border-neon-blue/60 hover:bg-white/5 transition-all group"
              >
                <FaGithub className="text-xl text-slate-400 group-hover:text-white transition-colors" />
                <span className="font-semibold text-sm text-slate-200 group-hover:text-white">
                  GitHub
                </span>
              </a>

              <a
                href="https://wa.me/60177276326"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-black/35 border border-white/10 rounded-xl hover:border-emerald-400/60 hover:bg-white/5 transition-all group"
              >
                <FaWhatsapp className="text-xl text-slate-400 group-hover:text-emerald-400 transition-colors" />
                <span className="font-semibold text-sm text-slate-200 group-hover:text-white">
                  WhatsApp
                </span>
              </a>

              <a
                href="mailto:weilong02@gmail.com"
                className="flex items-center gap-3 p-4 bg-black/35 border border-white/10 rounded-xl hover:border-neon-blue/60 hover:bg-white/5 transition-all group"
              >
                <FaEnvelope className="text-xl text-slate-400 group-hover:text-neon-blue transition-colors" />
                <span className="font-semibold text-sm text-slate-200 group-hover:text-white">
                  Email
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
