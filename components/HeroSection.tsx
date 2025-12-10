'use client'

import { ENROLLMENT_LINK } from '@/constants'

export default function HeroSection() {
  return (
    <section id="hero" className="relative bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 text-white min-h-screen flex items-center">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djJoLTJ2LTJoMnptMCAwVjMyaDJ2MmgtMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
      <div className="section-container relative z-10 w-full">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight animate-slide-up">
            Domine Psicofarmacologia com Segurança, Clareza e Autonomia Clínica
            <span className="block text-navy-300 mt-2">
              Especialmente para Psicólogos
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-navy-100 mb-10 max-w-3xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Aprimore sua prática clínica com neurociência, psicopatologia atualizada e compreensão profunda dos psicofármacos na atuação multidisciplinar.
          </p>
          <a
            href={ENROLLMENT_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white text-navy-900 font-bold py-5 px-10 rounded-lg text-lg md:text-xl transition-all duration-300 transform hover:scale-110 shadow-2xl hover:shadow-white/20 animate-slide-up"
            style={{ animationDelay: '0.4s' }}
          >
            <span>📘</span>
            <span>Inscreva-se agora na Hotmart</span>
          </a>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  )
}

