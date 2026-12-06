import { motion } from "framer-motion";

export default function ProjectCard({ project, index, onSelect }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      viewport={{ once: true }}
      className="group relative bg-glass backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden hover:border-neon-blue/45 hover:shadow-[0_0_24px_rgba(168,85,247,0.12)] transition-all duration-300 flex flex-col"
    >
      {/* Project Image */}
      <div className="relative h-44 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a12] to-transparent z-10 opacity-65" />
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-pink transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
          {project.description}
        </p>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-mono text-neon-pink bg-white/5 border border-white/15 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Card Footer */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-xs font-semibold text-neon-pink hover:underline flex items-center gap-1.5 cursor-pointer"
          >
            <span>View Details</span>
            <span aria-hidden="true">&rarr;</span>
          </button>
          <span className="text-xs font-mono text-slate-400">
            {project.category}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
