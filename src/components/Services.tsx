import banhoImage from '../assets/banho.jpg'
import tosaImage from '../assets/tosa.jpg'
import unhasImage from '../assets/corte-unhas.jpg'
import { WHATSAPP_NUMBER } from '../data/products'

const SERVICES = [
  {
    title: 'Banho',
    description: 'Um banho especial para manter seu pet limpo e confortável.',
    icon: 'bathtub',
    iconWrapper: 'bg-primary-container text-primary',
    image: banhoImage,
    alt: 'Cachorro feliz recebendo banho com espuma suave e cuidado',
    whatsappText: 'Olá! Gostaria de agendar um Banho na LOTHI PET.',
  },
  {
    title: 'Tosa',
    description:
      'Cuidados com a pelagem para deixar seu pet ainda mais confortável.',
    icon: 'content_cut',
    iconWrapper: 'bg-secondary-container text-on-secondary-container',
    image: tosaImage,
    alt: 'Cachorro calmo sendo escovado e tosado com atenção',
    whatsappText: 'Olá! Gostaria de agendar Tosa na LOTHI PET.',
  },
  {
    title: 'Corte de unhas',
    description: 'Higiene e cuidado para o bem-estar do seu melhor amigo.',
    icon: 'pets',
    iconWrapper: 'bg-primary-container text-primary',
    image: unhasImage,
    alt: 'Profissional cuidando com delicadeza do corte de unhas de um pet',
    whatsappText: 'Olá! Gostaria de agendar Corte de unhas na LOTHI PET.',
  },
]

function Services() {
  return (
    <section
      id="servicos"
      className="py-gutter-2xl lg:py-section bg-surface-container-lowest border-y border-outline-variant"
    >
      <div className="max-w-[1280px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-primary uppercase tracking-wider">
            Nossos Serviços
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Carinho e cuidado em cada detalhe
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Seu pet merece atenção especial. Conheça nossos serviços.
          </p>
        </div>

        {/* 3 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="bg-surface border border-outline-variant rounded-lg overflow-hidden shadow-sm flex flex-col h-full"
            >
              <div className="aspect-[4/3] w-full bg-surface-container overflow-hidden">
                <img
                  src={service.image}
                  alt={service.alt}
                  className="w-full h-full object-cover block"
                />
              </div>
              <div className="p-gutter-lg flex flex-col flex-1 gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className={`w-10 h-10 rounded-full ${service.iconWrapper} inline-flex items-center justify-center shrink-0`}
                  >
                    <span
                      className="material-symbols-outlined text-[20px]"
                      aria-hidden="true"
                    >
                      {service.icon}
                    </span>
                  </span>
                  <h3 className="font-title text-title-lg text-on-surface">
                    {service.title}
                  </h3>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">
                  {service.description}
                </p>
                <footer className="mt-auto pt-gutter-sm">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(service.whatsappText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90"
                  >
                    <span
                      className="material-symbols-outlined text-[18px]"
                      aria-hidden="true"
                    >
                      chat
                    </span>
                    <span>Agendar atendimento</span>
                  </a>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
