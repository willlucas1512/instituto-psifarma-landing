'use client'

const pillars = [
  {
    title: 'Integração entre Psicologia, Psiquiatria e Neurociência',
    icon: '🧠',
    description: 'Abordagem multidisciplinar que integra diferentes áreas do conhecimento para uma visão completa do paciente.',
  },
  {
    title: 'Psicofarmacologia para Psicólogos — sem medicalização indevida',
    icon: '💊',
    description: 'Compreensão aprofundada dos psicofármacos sem promover medicalização desnecessária, respeitando a autonomia profissional.',
  },
  {
    title: 'Neurociência aplicada à prática clínica',
    icon: '🔬',
    description: 'Conhecimento científico atualizado sobre o funcionamento cerebral aplicado diretamente na prática clínica.',
  },
  {
    title: 'Cuidado centrado no paciente',
    icon: '❤️',
    description: 'Foco no bem-estar e na integralidade do sujeito, priorizando o cuidado humanizado e personalizado.',
  },
  {
    title: 'Autonomia profissional baseada em ciência',
    icon: '📚',
    description: 'Desenvolvimento de autonomia clínica fundamentada em evidências científicas e conhecimento atualizado.',
  },
]

export default function PillarsSection() {
  return (
    <section id="pilares" className="bg-gray-50 py-20">
      <div className="section-container">
        <h2 className="section-title animate-fade-in">Pilares do Instituto PsiFarma</h2>
        <p className="section-subtitle animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Fundamentos que guiam nossa abordagem educacional e clínica
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className="card animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-5xl mb-4">{pillar.icon}</div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">{pillar.title}</h3>
              <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

