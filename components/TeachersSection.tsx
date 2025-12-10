'use client'

const teachers = [
  {
    name: 'Angela Rodrigues',
    role: 'Psiquiatra',
    expertise: 'Conteúdo médico, psicofarmacologia, neurociência',
    icon: '👩‍⚕️',
  },
  {
    name: 'Inda Lages Nascimento',
    role: 'Psicóloga',
    expertise: 'Aplicação clínica, DSM-5, psicopatologia, condução terapêutica',
    icon: '🧠',
  },
  {
    name: 'Amanda Raquel',
    role: 'Gestão Operacional',
    expertise: 'Organização, suporte, experiência do aluno',
    icon: '📚',
  },
]

export default function TeachersSection() {
  return (
    <section id="ministrantes" className="bg-white py-20">
      <div className="section-container">
        <h2 className="section-title animate-fade-in">Ministrantes</h2>
        <p className="section-subtitle animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Professores especializados com vasta experiência prática e acadêmica
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {teachers.map((teacher, index) => (
            <div
              key={index}
              className="card text-center animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-6xl mb-4">{teacher.icon}</div>
              <h3 className="text-2xl font-bold text-navy-900 mb-2">{teacher.name}</h3>
              <p className="text-navy-700 font-semibold mb-4">{teacher.role}</p>
              <p className="text-gray-600 leading-relaxed">{teacher.expertise}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

