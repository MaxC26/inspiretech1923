import { ArrowRight, Code, HeartHandshake, Server, Users } from 'lucide-react'
import nuestroEquipoImg from '../assets/break.webp'

const NuestroEquipo = () => {
  return (
    <section id='equipo' className='py-20 bg-gray-900'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-12' data-aos='fade-down'>
          <h2 className='text-3xl md:text-4xl font-bold mb-6 text-white'>
            Nuestro Equipo
          </h2>
          <p className='text-gray-300 max-w-3xl mx-auto'>
            Contamos con un equipo multidisciplinario que combina experiencia empresarial,
            conocimiento tecnológico y capacidades especializadas en gestión de talento.
            Trabajamos de manera colaborativa para ofrecer soluciones innovadoras,
            eficientes y alineadas con los objetivos de cada cliente.
          </p>
        </div>
        <div className='flex flex-col md:flex-row items-center gap-8'>
          <div className='md:w-1/2' data-aos='fade-right'>
            <div className='relative w-full h-80 rounded-xl overflow-hidden shadow-xl border border-teal-500/20'>
              <img
                src={nuestroEquipoImg}
                alt='Equipo de trabajo'
                className='w-full h-full object-cover'
              />
            </div>
          </div>
          <div className='md:w-1/2'>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              <div
                className='bg-gray-800 p-6 rounded-lg border border-teal-500/20 border-card transform transition-all duration-300 shadow-lg'
                data-aos='fade-up'
              >
                <Users className='w-6 h-6 text-teal-400 mb-2' aria-hidden='true' />
                <h3 className='font-semibold text-white text-lg mb-2'>
                  Experiencia Multidisciplinaria
                </h3>
                <p className='text-gray-400'>
                  Profesionales con experiencia en estrategia empresarial, tecnología,
                  gestión de procesos y desarrollo organizacional.
                </p>
              </div>
              <div
                className='bg-gray-800 p-6 rounded-lg border border-teal-500/20 border-card transform transition-all duration-300 shadow-lg'
                data-aos='fade-up'
              >
                <Code className='w-6 h-6 text-teal-400 mb-2' aria-hidden='true' />
                <h3 className='font-semibold text-white text-lg mb-2'>
                  Especialización Tecnológica
                </h3>
                <p className='text-gray-400'>
                  Especialistas en desarrollo de software, arquitectura de soluciones,
                  infraestructura, integraciones y transformación digital.
                </p>
              </div>
              <div
                className='bg-gray-800 p-6 rounded-lg border border-teal-500/20 border-card transform transition-all duration-300 shadow-lg'
                data-aos='fade-up'
              >
                <Server className='w-6 h-6 text-teal-400 mb-2' aria-hidden='true' />
                <h3 className='font-semibold text-white text-lg mb-2'>
                  Gestión y Desarrollo de Talento
                </h3>
                <p className='text-gray-400'>
                  Profesionales especializados en identificación, evaluación y selección
                  de talento para diferentes industrias y niveles organizacionales.
                </p>
              </div>
              <div
                className='bg-gray-800 p-6 rounded-lg border border-teal-500/20 border-card transform transition-all duration-300 shadow-lg'
                data-aos='fade-up'
              >
                <HeartHandshake className='w-6 h-6 text-teal-400 mb-2' aria-hidden='true' />
                <h3 className='font-semibold text-white text-lg mb-2'>
                  Compromiso con el Cliente
                </h3>
                <p className='text-gray-400'>
                  Trabajamos como una extensión de tu organización, ofreciendo atención
                  personalizada, acompañamiento continuo y orientación a resultados.
                </p>
              </div>
            </div>
            <div className='mt-8'>
              <a
                href='#servicios'
                className='inline-flex items-center text-teal-400 hover:text-teal-300 hover:underline font-medium transition-colors duration-300'
              >
                Ver más <ArrowRight className='ml-2 h-5 w-5' />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NuestroEquipo

