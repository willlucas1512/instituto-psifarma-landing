'use client'

import { ENROLLMENT_LINK } from '@/constants'

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white py-12">
      <div className="section-container">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">Instituto PsiFarma</h3>
          <p className="text-navy-200 mb-8">
            Atualização em Transtornos Mentais e Psicofarmacologia: Perspectiva Integrada em Neurociência
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <a
              href={ENROLLMENT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Inscreva-se agora
            </a>
            <a
              href="#hero"
              className="bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-8 rounded-lg border-2 border-white transition-all duration-300 transform hover:scale-105"
            >
              Voltar ao topo
            </a>
          </div>
          <div className="border-t border-navy-700 pt-8 text-navy-300 text-sm">
            <p>© {new Date().getFullYear()} Instituto PsiFarma. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

