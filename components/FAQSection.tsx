'use client'

import { useState } from 'react'

const faqs = [
  {
    question: 'Psicólogos podem estudar psicofarmacologia?',
    answer: 'Sim! O curso é especialmente desenvolvido para psicólogos que desejam compreender a psicofarmacologia de forma ética e responsável, sem promover medicalização indevida. O conhecimento sobre psicofármacos é essencial para uma atuação multidisciplinar eficaz e para melhor orientação dos pacientes.',
  },
  {
    question: 'O curso oferece certificado?',
    answer: 'Sim, o curso oferece certificado de conclusão para todos os participantes que completarem os módulos e atividades propostas.',
  },
  {
    question: 'As aulas são gravadas?',
    answer: 'Sim, todas as aulas são gravadas e ficam disponíveis na plataforma para você assistir quando e quantas vezes quiser, no seu próprio ritmo.',
  },
  {
    question: 'O curso é prático?',
    answer: 'Sim! O curso combina fundamentos teóricos com aplicação prática, incluindo casos clínicos, discussões e orientações para aplicação direta na sua prática profissional.',
  },
  {
    question: 'Há suporte para dúvidas?',
    answer: 'Sim, oferecemos suporte através da equipe de gestão operacional para esclarecer dúvidas sobre o conteúdo, plataforma e experiência do aluno.',
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="bg-white py-20">
      <div className="section-container">
        <h2 className="section-title animate-fade-in">Perguntas Frequentes</h2>
        <p className="section-subtitle animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Tire suas dúvidas sobre o curso
        </p>
        <div className="max-w-3xl mx-auto mt-12 space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-2 border-gray-200 rounded-xl overflow-hidden transition-all duration-300 hover:border-navy-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left p-6 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors duration-200"
              >
                <span className="font-semibold text-lg text-navy-900 pr-4">{faq.question}</span>
                <span className="text-navy-700 text-2xl flex-shrink-0 transform transition-transform duration-300">
                  {openIndex === index ? '−' : '+'}
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-6 text-gray-700 leading-relaxed">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

