"use client"

export default function Skills() {
  const skills = [
    {
      category: "Frontend",
      items: ["HTML5", "CSS3", "JavaScript", "React", "Responsive Design"],
      color: "from-pink-500 to-pink-600",
    },
    {
      category: "Backend",
      items: ["Node.js", "APIs REST", "Bases de datos", "Git", "GitHub"],
      color: "from-purple-500 to-purple-600",
    },
    {
      category: "Tools",
      items: ["VS Code", "GitHub", "Markdown", "Bootstrap", "Tailwind CSS"],
      color: "from-pink-500 to-purple-500",
    },
    {
      category: "Soft Skills",
      items: ["Comunicación", "Creatividad", "Empatía", "Autodidacta", "Resolución de problemas"],
      color: "from-purple-500 to-pink-500",
    },
  ]

  return (
    <section id="habilidades" className="py-20 px-4 relative overflow-hidden">
      <div className="absolute -bottom-20 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold mb-12 text-center gradient-text">💎 Habilidades</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="glass p-8 rounded-xl border border-white/10 hover:border-pink-400 transition-all duration-300 group hover:shadow-xl hover:shadow-pink-500/20 animate-slide-in-left"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${skill.color} bg-clip-text text-transparent`}>
                {skill.category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {skill.items.map((item, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-400/30 rounded-full text-sm text-white/90 hover:bg-gradient-to-r hover:from-pink-500/40 hover:to-purple-500/40 transition-all duration-300 transform hover:scale-110 cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
