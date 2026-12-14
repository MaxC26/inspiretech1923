import { ChartNoAxesCombined, CodeXml, Headset, Users } from 'lucide-react'
import queHacemosImg from '../assets/server-hub.webp'

const QueHacemos = () => {
  return (
    <section id='que-hacemos' className='py-20 bg-gray-800'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex flex-col md:flex-row items-center gap-8'>
          <div className='md:w-1/2 order-2 md:order-1'>
            <div data-aos='fade-down'>
              <h2 className='text-3xl md:text-4xl font-bold mb-6 text-white'>
                ¿Qué hacemos?
              </h2>
              <p className='text-gray-300 mb-4'>
                Impulsamos el crecimiento y la transformación de las organizaciones
                mediante soluciones estratégicas, tecnológicas y de talento humano.
                Comprendemos las necesidades de cada cliente para ofrecer soluciones
                innovadoras, escalables y alineadas con sus objetivos de negocio.
              </p>
              <p className='text-gray-300 mb-6'>
                Nuestro compromiso es generar valor, acompañando a nuestros clientes desde
                la definición de la estrategia hasta su implementación y evolución
                continua.
              </p>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8'>
              <div
                className='bg-gray-900 p-4 rounded-lg border border-teal-500/20 border-card transform hover:scale-105 transition-all duration-300 hover:shadow-teal-900/20 shadow-lg hover:border-teal-500/50'
                data-aos='fade-up'
              >
                <ChartNoAxesCombined
                  className='w-6 h-6 text-teal-400 mb-2'
                  aria-hidden='true'
                />
                <h3 className='font-semibold text-teal-400 mb-2'>
                  Consultoría Estratégica y Tecnológica
                </h3>
                <p className='text-gray-400 text-sm'>
                  Diseñamos estrategias, optimizamos procesos e impulsamos la
                  transformación digital para fortalecer la competitividad y maximizar el
                  valor de tu negocio.
                </p>
              </div>
              <div
                className='bg-gray-900 p-4 rounded-lg border border-teal-500/20 border-card transform hover:scale-105 transition-all duration-300 hover:shadow-teal-900/20 shadow-lg hover:border-teal-500/50'
                data-aos='fade-up'
              >
                <CodeXml className='w-6 h-6 text-teal-400 mb-2' aria-hidden='true' />
                <h3 className='font-semibold text-teal-400 mb-2'>
                  Desarrollo de Software
                </h3>
                <p className='text-gray-400 text-sm'>
                  Creamos soluciones digitales a medida, automatizamos procesos e
                  integramos plataformas para potenciar la eficiencia y productividad de
                  tu organización.
                </p>
              </div>
              <div
                className='bg-gray-900 p-4 rounded-lg border border-teal-500/20 border-card transform hover:scale-105 transition-all duration-300 hover:shadow-teal-900/20 shadow-lg hover:border-teal-500/50'
                data-aos='fade-up'
              >
                <Headset className='w-6 h-6 text-teal-400 mb-2' aria-hidden='true' />
                <h3 className='font-semibold text-teal-400 mb-2'>
                  Soporte y Gestión de TI
                </h3>
                <p className='text-gray-400 text-sm'>
                  Gestionamos y brindamos soporte especializado a tus plataformas
                  tecnológicas, garantizando una operación eficiente y fortaleciendo su
                  estabilidad, seguridad y continuidad operativa.
                </p>
              </div>
              <div
                className='bg-gray-900 p-4 rounded-lg border border-teal-500/20 border-card transform hover:scale-105 transition-all duration-300 hover:shadow-teal-900/20 shadow-lg hover:border-teal-500/50'
                data-aos='fade-up'
              >
                <Users className='w-6 h-6 text-teal-400 mb-2' aria-hidden='true' />
                <h3 className='font-semibold text-teal-400 mb-2'>
                  Outsourcing & Headhunting
                </h3>
                <p className='text-gray-400 text-sm'>
                  Conectamos empresas con talento especializado mediante soluciones
                  flexibles de outsourcing, reclutamiento y búsqueda de perfiles
                  profesionales, gerenciales y ejecutivos, alineados con las necesidades
                  de cada organización.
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

export default QueHacemos

