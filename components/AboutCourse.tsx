'use client'

const videos = [
  {
    title: 'O que esperar do curso',
    duration: '10-15 min',
  },
  {
    title: 'O que é integralidade médica?',
    duration: '10-15 min',
  },
  {
    title: 'Autonomia profissional e plataformas de pesquisa científica',
    duration: '10-15 min',
  },
  {
    title: 'Como a IA pode contribuir para aperfeiçoar a conduta terapêutica',
    duration: '10-15 min',
  },
]

export default function AboutCourse() {
  return (
    <section id="sobre-curso" className="bg-white py-20">
      <div className="section-container">
        <h2 className="section-title animate-fade-in">Introdução ao Curso</h2>
        <p className="section-subtitle animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Vídeos introdutórios que preparam você para uma jornada de aprendizado transformadora
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 max-w-4xl mx-auto">
          {videos.map((video, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-navy-50 to-gray-50 rounded-xl p-6 border-2 border-navy-100 hover:border-navy-300 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-16 h-16 bg-navy-700 rounded-lg flex items-center justify-center text-white text-2xl">
                  ▶️
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-navy-900 mb-2">{video.title}</h3>
                  <p className="text-sm text-gray-600">{video.duration}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

