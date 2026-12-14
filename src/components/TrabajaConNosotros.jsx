import queHacemosImg from '../assets/server-hub.webp'

const TrabajaConNosotros = () => {
  return (
    <section id='trabaja-con-nosotros' className='py-20 bg-gray-800'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex flex-col md:flex-row items-center gap-8'>
          <div className='md:w-1/2 order-2 md:order-1'>
            <div data-aos='fade-down'>
              <h2 className='text-3xl md:text-4xl font-bold mb-6 text-white'>
                ¿Por qué trabajar con nosotros?
              </h2>
              <p className='text-gray-300 mb-6'>
                En <span className='text-teal-400 font-semibold'>InspireTech1923</span>,
                entendemos que cada organización enfrenta desafíos únicos. Combinamos
                experiencia, innovación y flexibilidad para ofrecer soluciones alineadas
                con tus objetivos de negocio, construyendo relaciones de confianza y
                generando valor sostenible.
              </p>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8'>
              <div
                className='bg-gray-900 p-4 rounded-lg border border-teal-500/20 border-card transform hover:scale-105 transition-all duration-300 hover:shadow-teal-900/20 shadow-lg hover:border-teal-500/50'
                data-aos='fade-up'
              >
                <h3 className='font-semibold text-teal-400 mb-2'>
                  Enfoque en Resultados
                </h3>
                <p className='text-gray-400 text-sm'>
                  Orientamos nuestras soluciones a generar valor, mejorar la eficiencia y
                  contribuir al crecimiento de tu organización.
                </p>
              </div>
              <div
                className='bg-gray-900 p-4 rounded-lg border border-teal-500/20 border-card transform hover:scale-105 transition-all duration-300 hover:shadow-teal-900/20 shadow-lg hover:border-teal-500/50'
                data-aos='fade-up'
              >
                <h3 className='font-semibold text-teal-400 mb-2'>
                  Experiencia y Especialización
                </h3>
                <p className='text-gray-400 text-sm'>
                  Combinamos conocimiento empresarial, experiencia tecnológica y talento
                  especializado para abordar desafíos complejos.
                </p>
              </div>
              <div
                className='bg-gray-900 p-4 rounded-lg border border-teal-500/20 border-card transform hover:scale-105 transition-all duration-300 hover:shadow-teal-900/20 shadow-lg hover:border-teal-500/50'
                data-aos='fade-up'
              >
                <h3 className='font-semibold text-teal-400 mb-2'>
                  Flexibilidad y Adaptabilidad
                </h3>
                <p className='text-gray-400 text-sm'>
                  Ofrecemos soluciones personalizadas y escalables que evolucionan con las
                  necesidades de tu negocio.
                </p>
              </div>

              <div
                className='bg-gray-900 p-4 rounded-lg border border-teal-500/20 border-card transform hover:scale-105 transition-all duration-300 hover:shadow-teal-900/20 shadow-lg hover:border-teal-500/50'
                data-aos='fade-up'
              >
                <h3 className='font-semibold text-teal-400 mb-2'>
                  Compromiso y Confianza
                </h3>
                <p className='text-gray-400 text-sm'>
                  Construimos relaciones de largo plazo basadas en la transparencia, la
                  responsabilidad y el acompañamiento continuo.
                </p>
              </div>
            </div>
          </div>
          <div className='md:w-1/2 order-1 md:order-2' data-aos='fade-left'>
            <div className='relative w-full h-80 rounded-xl overflow-hidden shadow-xl border border-teal-500/20'>
              <img
                src={queHacemosImg}
                alt='Desarrollo de código'
                className='w-full h-full object-cover'
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrabajaConNosotros

