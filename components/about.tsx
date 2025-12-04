"use client"

export default function About() {
  const interests = [
    { icon: "🔭", title: "Exploradora", desc: "Trabajando en mi repositorio personal" },
    { icon: "📝", title: "Aprendiendo", desc: "Git, GitHub, Markdown y Japonés" },
    { icon: "💬", title: "Experta en", desc: "Pseudocódigo y Cultura Japonesa" },
    { icon: "⚡", title: "Dato Curioso", desc: "Tengo un animal de apoyo emocional" },
    { icon: "🌱", title: "Gustos", desc: "Naturaleza y animales" },
    { icon: "📚", title: "Valores", desc: "Crianza con empatía y bienestar" },
  ]

  return (
    <section id="sobre" className="py-20 px-4 bg-purple-950/30 relative overflow-hidden">
      <div className="absolute -top-20 right-0 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold mb-12 text-center gradient-text">🌈 Sobre Mí</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {interests.map((item, index) => (
            <div
              key={index}
              className="glass p-6 rounded-xl border border-white/10 hover:border-pink-400 transition-all duration-300 group hover:shadow-lg hover:shadow-pink-500/30 cursor-pointer transform hover:scale-105 animate-bounce-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-5xl mb-4 group-hover:animate-float">{item.icon}</div>
              <h3 className="text-xl font-bold text-pink-300 mb-2 group-hover:text-pink-200 transition-colors">
                {item.title}
              </h3>
              <p className="text-white/70 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
