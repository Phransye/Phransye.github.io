"use client";

export default function Photo() {
  return (
    <section id="esencia" className="py-20 px-4 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center gradient-text">
          Mi Esencia Kawaii 🎀
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Photo Placeholder */}
          <div className="flex justify-center animate-float">
            <div className="relative w-85 h-100">
              {/* Placeholder para la foto chibi */}
              <div className="w-full h-full glass rounded-3xl overflow-hidden border-2 border-pink-400 animate-pulse-glow flex items-center justify-center">
                <div className="text-center">
                  <img src="./chibi3.png" alt="Chibi" />
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 text-4xl animate-twinkle">
                🌸
              </div>
              <div
                className="absolute -bottom-4 -left-4 text-3xl animate-twinkle"
                style={{ animationDelay: "1s" }}
              >
                💜
              </div>
              <div className="absolute top-1/2 -left-8 text-2xl animate-bounce">
                ✨
              </div>
            </div>
          </div>

          {/* Bio Chibi */}
          <div className="animate-slide-in-right">
            <div className="space-y-6">
              <div className="glass p-6 rounded-xl border border-pink-300/30 hover:border-pink-400 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/20 hover:scale-105 transform">
                <h3 className="text-2xl font-bold text-pink-300 mb-3">
                  💻 Dev Trainee
                </h3>
                <p className="text-white/80">
                  Actualmente aprendiendo Git, GitHub, Markdown y cultivando mis
                  habilidades en desarrollo web moderno.
                </p>
              </div>

              <div className="glass p-6 rounded-xl border border-purple-300/30 hover:border-purple-400 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 hover:scale-105 transform">
                <h3 className="text-2xl font-bold text-purple-300 mb-3">
                  🌿 Naturaleza & Animales
                </h3>
                <p className="text-white/80">
                  Apasionada por la naturaleza, los animales y el bienestar
                  emocional. Mi mascota es mi compañera de desarrollo.
                </p>
              </div>

              <div className="glass p-6 rounded-xl border border-pink-300/30 hover:border-pink-400 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/20 hover:scale-105 transform">
                <h3 className="text-2xl font-bold text-pink-300 mb-3">
                  💜 Filosofía de Vida
                </h3>
                <p className="text-white/80">
                  Creo en la unicidad de cada vínculo. No existe una relación
                  igual a otra. Cada conexión es especial.
                </p>
              </div>

              <div className="glass p-6 rounded-xl border border-purple-300/30 hover:border-purple-400 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 hover:scale-105 transform">
                <h3 className="text-2xl font-bold text-purple-300 mb-3">
                  🎵 Música
                </h3>
                <p className="text-white/80">
                  Rush, Lady Gaga, Soda Stereo, Kyary Pamyu Pamyu, Vaundy y más.
                  La música es mi inspiración.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
