"use client"

import { Github, ExternalLink } from "lucide-react"

export default function Projects() {
  const projects = [
    {
      title: "Mi Primer Portfolio",
      description: "Sitio web personal mostrando mis habilidades y proyectos con diseño kawaii profesional.",
      tags: ["HTML", "CSS", "JavaScript", "Responsive"],
      github: "#",
      live: "#",
      color: "from-pink-500 to-pink-600",
    },
    {
      title: "Proyecto Bootcamp",
      description: "Aplicación desarrollada durante mi entrenamiento en bootcamp con enfoque práctico.",
      tags: ["React", "API REST", "Bootstrap"],
      github: "#",
      live: "#",
      color: "from-purple-500 to-purple-600",
    },
    {
      title: "Experimento Personal",
      description: "Proyecto de aprendizaje explorando nuevas tecnologías y patrones de diseño.",
      tags: ["JavaScript", "CSS3", "Learning"],
      github: "#",
      live: "#",
      color: "from-pink-500 to-purple-500",
    },
  ]

  return (
    <section id="proyectos" className="py-20 px-4 bg-purple-950/20 relative overflow-hidden">
      <div className="absolute -top-32 left-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold mb-12 text-center gradient-text">🚀 Proyectos</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass p-6 rounded-xl border border-white/10 hover:border-pink-400 transition-all duration-300 group overflow-hidden relative hover:shadow-xl hover:shadow-pink-500/30 transform hover:scale-105 animate-bounce-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Gradient Background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              ></div>

              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-pink-300 transition-colors">
                  {project.title}
                </h3>

                <p className="text-white/70 text-sm mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 bg-white/10 rounded-full text-pink-300 border border-pink-400/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-sm text-white/70 hover:text-pink-400 transition-colors"
                  >
                    <Github className="w-4 h-4" /> Código
                  </a>
                  <a
                    href={project.live}
                    className="flex items-center gap-2 text-sm text-white/70 hover:text-pink-400 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" /> Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
