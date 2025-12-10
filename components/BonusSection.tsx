'use client'

const bonuses = [
  {
    title: 'Delimitação das competências profissionais de psicólogos e médicos',
    icon: '⚖️',
    description: 'Compreensão clara das fronteiras e competências de cada profissão na área da saúde mental.',
  },
  {
    title: 'Perícia médica na saúde mental',
    icon: '📋',
    description: 'Conhecimento sobre perícia médica e sua aplicação no contexto da saúde mental.',
  },
]

export default function BonusSection() {
  return (
    <section id="bonus" className="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-20">
      <div className="section-container">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-yellow-400 text-navy-900 px-6 py-2 rounded-full font-bold mb-6 animate-fade-in">
            🎁 BÔNUS EXCLUSIVOS
          </div>
          <h2 className="section-title text-white mb-12 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Conteúdos Extras para Você
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {bonuses.map((bonus, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1 + 0.2}s` }}
              >
                <div className="text-5xl mb-4">{bonus.icon}</div>
                <h3 className="text-xl font-bold mb-3">{bonus.title}</h3>
                <p className="text-navy-200 leading-relaxed">{bonus.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

