'use client'

import { ENROLLMENT_LINK } from '@/constants'

const benefits = [
  'Melhor compreensão diagnóstica',
  'Segurança na análise clínica',
  'Melhor diálogo com psiquiatras',
  'Orientação ao paciente baseada em ciência',
  'Atualização em neurociência e psicopatologia',
]

export default function BenefitsSection() {
  return (
    <section id="beneficios" className="bg-gray-50 py-20">
      <div className="section-container">
        <h2 className="section-title animate-fade-in">Benefícios do Curso</h2>
        <p className="section-subtitle animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Transforme sua prática clínica com conhecimento científico atualizado
        </p>
        <div className="max-w-4xl mx-auto mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-4 bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex-shrink-0 w-8 h-8 bg-navy-700 rounded-full flex items-center justify-center text-white font-bold">
                  ✓
                </div>
                <p className="text-lg text-gray-800 font-medium">{benefit}</p>
              </div>
            ))}
          </div>
          <div className="text-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <a
              href={ENROLLMENT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-block"
            >
              Garantir minha vaga agora
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

