import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import ProjectCard from "./ProjectCard";
import easyCookImg from "../assets/easycook.png";

const projects = [
  {
    title: "SportHall",
    category: "MERN Web App",
    badge: "MERN Stack Web App",
    description:
      "A MERN stack booking platform based on the Sport Hall in Universiti Teknologi Malaysia. Features conflict detection algorithms to prevent double-bookings, an interactive Admin Dashboard, and JWT authentication.",
    highlights: [
      "Implemented slot conflict detection algorithms to prevent overlapping double-bookings.",
      "Built an interactive Admin Dashboard for court availability, reservations, and user management.",
      "Secured API endpoints with JWT authentication and role-based access control.",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind"],
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop",
  },
  {
    title: "EasyCook",
    category: "Mobile App",
    badge: "AI Mobile Application",
    description:
      "AI-powered mobile recipe app built with MVVM architecture using Gemini 1.5 Flash to recognize ingredients from photo uploads. Integrated Spoonacular API and Firebase for recipe data, authentication, and cloud storage.",
    highlights: [
      "Used Gemini 1.5 Flash to recognize cooking ingredients directly from user-uploaded photos.",
      "Integrated Spoonacular API and Firebase for detailed recipe lookups, authentication, and cloud storage.",
      "Managed full development lifecycle iteratively using Water-Scrum-Fall hybrid methodologies.",
    ],
    tech: [
      "Flutter",
      "Dart",
      "Firebase",
      "Spoonacular API",
      "Gemini 1.5 Flash",
      "MVVM",
      "Agile",
    ],
    image: easyCookImg,
  },
  {
    title: "RecycleGo",
    category: "Award Winner",
    badge: "7th Place @STARTUP'24",
    description:
      "Location-based recycling app promoting eco-friendly habits in University area. Integrated Google Maps API for tracking and JIRA for Agile project management.",
    highlights: [
      "Integrated Google Maps API to help users locate nearby recycling bins and drop-off points.",
      "Managed sprint planning and issue tracking via Jira under Agile practices.",
      "Awarded 7th Place for Innovation & Usability at Application Development Showcase @STARTUP'24.",
    ],
    tech: ["Flutter", "Google Maps API", "Firebase", "Agile"],
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=1470&auto=format&fit=crop",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };

    if (selectedProject) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="py-20 relative scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl md:text-5xl font-bold text-center mb-14 text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-pink"
        >
          Featured Work
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0f101d]/95 backdrop-blur-xl border border-white/15 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl"
            >
              <div className="relative h-48 overflow-hidden border-b border-white/10">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f101d] via-transparent to-transparent z-10" />
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-3 right-3 z-20 p-2 rounded-lg bg-black/60 border border-white/15 text-slate-200 hover:text-white hover:bg-black/80 transition-colors cursor-pointer"
                >
                  <FaTimes size={16} />
                </button>
              </div>

              <div className="p-6 sm:p-7">
                <span className="inline-block text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-neon-pink mb-2">
                  {selectedProject.badge}
                </span>
                <h3
                  id="project-modal-title"
                  className="text-2xl font-bold text-white mb-3"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  {selectedProject.description}
                </p>

                <ul className="list-disc list-outside ml-4 text-slate-300 text-sm space-y-1.5 mb-5 leading-relaxed">
                  {selectedProject.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-mono text-neon-pink bg-white/5 border border-white/15 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
