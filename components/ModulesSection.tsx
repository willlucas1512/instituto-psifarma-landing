'use client'

const modules = [
  {
    title: 'Módulo I',
    subtitle: 'Transtornos Mentais e DSM-5',
    topics: [
      'Como interpretar e aplicar o DSM-5',
      'Esquizofrenia e transtornos relacionados',
      'Transtornos ansiosos I',
      'Transtornos ansiosos II',
      'Transtornos do humor',
      'Transtornos depressivos',
      'TOC',
      'Transtornos de personalidade',
      'Transtornos alimentares',
      'Transtornos do neurodesenvolvimento I',
      'Transtornos do neurodesenvolvimento II',
    ],
  },
  {
    title: 'Módulo II',
    subtitle: 'Psicofarmacologia Clínica',
    topics: [
      'Farmacologia dos transtornos psiquiátricos',
      'Psicofarmacologia dos transtornos de humor',
      'Psicofarmacologia dos transtornos de ansiedade',
      'Psicofarmacologia dos transtornos do neurodesenvolvimento',
      'Psicofarmacologia dos transtornos psicóticos',
      'Psicofarmacologia dos transtornos do grupo do TOC',
    ],
  },
  {
    title: 'Módulo III',
    subtitle: 'Neurociência e Neuropsicologia',
    topics: [
      'Aspectos neuropsicológicos',
      'Funcionamento cerebral nos transtornos',
      'Redes cerebrais: DMN, CEN e SAN',
      'Psicopatologias e engrenagens sociais',
    ],
  },
  {
    title: 'Módulo IV',
    subtitle: 'Prática Multidisciplinar Integrada',
    topics: [
      'Atuação multidisciplinar',
      'Integralidade do sujeito',
      'Exames de sangue fundamentais na psiquiatria',
      'Microbiota intestinal e saúde mental',
      'Suplementação como tratamento complementar',
    ],
  },
]

export default function ModulesSection() {
  return (
    <section id="modulos" className="bg-navy-900 text-white py-20">
      <div className="section-container">
        <h2 className="section-title text-white animate-fade-in">Módulos do Curso</h2>
        <p className="section-subtitle text-navy-200 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Estrutura completa e organizada para seu aprendizado
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          {modules.map((module, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-navy-700 rounded-lg flex items-center justify-center font-bold text-xl">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{module.title}</h3>
                  <p className="text-navy-300">{module.subtitle}</p>
                </div>
              </div>
              <ul className="space-y-3">
                {module.topics.map((topic, topicIndex) => (
                  <li key={topicIndex} className="flex items-start gap-3">
                    <span className="text-navy-300 mt-1">✓</span>
                    <span className="text-gray-100">{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

