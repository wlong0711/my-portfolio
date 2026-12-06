import { motion } from "framer-motion";
import {
  FaCode,
  FaLayerGroup,
  FaDatabase,
  FaChartBar,
  FaTools,
  FaProjectDiagram,
} from "react-icons/fa";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <FaCode className="text-neon-blue" />,
    skills: ["C#", "SQL", "JavaScript", "HTML", "CSS", "Java", "Dart", "C++"],
  },
  {
    title: "Frameworks & Technologies",
    icon: <FaLayerGroup className="text-neon-pink" />,
    skills: [
      ".NET",
      "Blazor",
      "Razor",
      "Entity Framework Core",
      "DevExpress",
      "React",
      "Vue.js",
      "Node.js",
      "Express.js",
      "Flutter",
      "Bootstrap",
      "Tailwind CSS",
    ],
  },
  {
    title: "Databases",
    icon: <FaDatabase className="text-neon-blue" />,
    skills: ["Microsoft SQL Server", "SSMS", "MongoDB", "Firebase"],
  },
  {
    title: "Reporting",
    icon: <FaChartBar className="text-neon-pink" />,
    skills: ["Crystal Reports", "DevExpress XtraReports"],
  },
  {
    title: "Tools",
    icon: <FaTools className="text-neon-blue" />,
    skills: [
      "Visual Studio",
      "Visual Studio Code",
      "Git",
      "GitHub",
      "Postman",
      "Jira",
      "Figma",
    ],
  },
  {
    title: "Architecture & Methodologies",
    icon: <FaProjectDiagram className="text-neon-pink" />,
    skills: ["REST APIs", "MVC", "MVVM", "Agile", "Scrum"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative overflow-hidden scroll-mt-20">
      {/* Background Decor */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-neon-blue opacity-5 rounded-full blur-[130px] -z-10" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl md:text-5xl font-bold text-center mb-14 text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-pink"
        >
          Technical Arsenal
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              viewport={{ once: true }}
              className="bg-glass backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:border-neon-blue/40 transition-all duration-300 hover:shadow-[0_0_24px_rgba(168,85,247,0.12)] group"
            >
              <div className="flex items-center gap-3.5 mb-5">
                <div className="text-xl p-3 bg-white/5 rounded-xl border border-white/10 group-hover:border-neon-blue/40 transition-colors">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-neon-pink transition-colors">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs bg-white/5 text-slate-200 border border-white/10 rounded-lg hover:bg-neon-blue/15 hover:text-white hover:border-neon-blue/50 transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
