"use client"

import { ArrowDown } from "lucide-react"

export default function Hero() {
  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl animate-float"></div>
      <div
        className="absolute bottom-20 right-10 w-40 h-40 bg-pink-500/20 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-slide-in-left">
        <h1 className="text-6xl md:text-7xl font-bold mb-4 animate-bounce-in">
          <span className="gradient-text">¡Hola! Soy Franci 🌸</span>
        </h1>

        <p className="text-xl md:text-2xl text-pink-200 mb-8 animate-slide-in-right" style={{ animationDelay: "0.2s" }}>
          Full Stack Developer | Amante de la naturaleza y los animales
        </p>

        <p className="text-lg text-white/70 mb-12 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.4s" }}>
          Estudiante apasionada por crear experiencias digitales hermosas y funcionales. <br />
          Especializada en tecnologías modernas con un toque creativo y kawaii ✨
        </p>

        <div className="flex gap-4 justify-center flex-wrap animate-bounce-in" style={{ animationDelay: "0.6s" }}>
          <a
            href="#esencia"
            className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold hover:shadow-lg hover:shadow-pink-500/50 transform hover:scale-105 transition-all duration-300"
          >
            Conocer más
          </a>
          <a
            href="#contacto"
            className="px-8 py-3 border-2 border-pink-400 rounded-full font-semibold hover:bg-pink-400/10 transform hover:scale-105 transition-all duration-300"
          >
            Contactar
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-pink-400" />
        </div>
      </div>
    </section>
  )
}
