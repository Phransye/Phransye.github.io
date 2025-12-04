"use client";

import type React from "react";

import { Mail, Instagram, Github } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar el email
    console.log("Email:", email, "Message:", message);
    setEmail("");
    setMessage("");
  };

  return (
    <section id="contacto" className="py-20 px-4 relative overflow-hidden">
      <div className="absolute -bottom-20 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold mb-4 text-center gradient-text">
          💌 ¡Conectémonos!
        </h2>
        <p className="text-center text-white/70 mb-12">
          ¿Tienes un proyecto interesante? ¡Hablemos!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <a
            href="mailto:tu-email@example.com"
            className="glass p-6 rounded-xl border border-white/10 hover:border-pink-400 transition-all duration-300 flex flex-col items-center gap-3 group hover:shadow-lg hover:shadow-pink-500/30 transform hover:scale-105"
          >
            <Mail className="w-8 h-8 text-pink-400 group-hover:animate-float" />
            <span className="text-white font-semibold">Email</span>
            <span className="text-white/60 text-sm">
              francis.osses.t@gmail.com
            </span>
          </a>

          <a
            href="https://www.instagram.com/phransye/"
            target="_blank"
            rel="noopener noreferrer"
            className="glass p-6 rounded-xl border border-white/10 hover:border-pink-400 transition-all duration-300 flex flex-col items-center gap-3 group hover:shadow-lg hover:shadow-pink-500/30 transform hover:scale-105"
          >
            <Instagram className="w-8 h-8 text-pink-400 group-hover:animate-float" />
            <span className="text-white font-semibold">Instagram</span>
            <span className="text-white/60 text-sm">@phransye</span>
          </a>

          <a
            href="https://github.com/Phransye"
            target="_blank"
            rel="noopener noreferrer"
            className="glass p-6 rounded-xl border border-white/10 hover:border-pink-400 transition-all duration-300 flex flex-col items-center gap-3 group hover:shadow-lg hover:shadow-pink-500/30 transform hover:scale-105"
          >
            <Github className="w-8 h-8 text-pink-400 group-hover:animate-float" />
            <span className="text-white font-semibold">GitHub</span>
            <span className="text-white/60 text-sm">@Phransye</span>
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          className="glass p-8 rounded-xl border border-white/10 hover:border-pink-400 transition-all duration-300"
        >
          <div className="mb-6">
            <label className="block text-white font-semibold mb-2">
              Correo
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu-email@example.com"
              className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-pink-400 transition-colors"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-white font-semibold mb-2">
              Mensaje
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="¡Cuéntame sobre tu proyecto!"
              rows={5}
              className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-pink-400 transition-colors resize-none"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-pink-500/50 transform hover:scale-105 transition-all duration-300"
          >
            Enviar Mensaje
          </button>
        </form>
      </div>
    </section>
  );
}
