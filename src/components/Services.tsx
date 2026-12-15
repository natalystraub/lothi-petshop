import { Bath, MessageCircle, PawPrint, Scissors } from 'lucide-react'
import banhoImage from '../assets/banho.jpg'
import tosaImage from '../assets/tosa.jpg'
import unhasImage from '../assets/corte-unhas.jpg'
import { whatsappLink } from '../data/whatsapp'
import { useI18n } from '../i18n/useI18n'

/** Serviços: chave do texto em `t.services.items`, ícone e foto. */
const SERVICES = [
  {
    key: 'bath',
    icon: Bath,
    iconWrapper: 'bg-primary-container text-primary',
    image: banhoImage,
  },
  {
    key: 'grooming',
    icon: Scissors,
    iconWrapper: 'bg-secondary-container text-on-secondary-container',
    image: tosaImage,
  },
  {
    key: 'nails',
    icon: PawPrint,
    iconWrapper: 'bg-primary-container text-primary',
    image: unhasImage,
  },
] as const

/**
 * Seção "Serviços" (`#servicos`): um card por serviço, cada um com botão que
 * abre o WhatsApp com a mensagem de agendamento.
 *
 * @returns A seção de serviços.
 */
function Services() {
  const { t } = useI18n()

  return (
    <section
      id="servicos"
      className="py-gutter-2xl lg:py-section bg-surface-container-lowest border-y border-outline-variant"
    >
      <div className="max-w-[1280px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-primary uppercase tracking-wider">
            {t.services.label}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            {t.services.title}
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {t.services.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {SERVICES.map((service) => {
            const text = t.services.items[service.key]

            return (
              <article
                key={service.key}
                className="bg-surface border border-outline-variant rounded-lg overflow-hidden shadow-sm flex flex-col h-full"
              >
                <div className="aspect-[4/3] w-full bg-surface-container overflow-hidden">
                  <img
                    src={service.image}
                    alt={text.alt}
                    className="w-full h-full object-cover block"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col flex-1 gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      className={`w-10 h-10 rounded-full ${service.iconWrapper} inline-flex items-center justify-center shrink-0`}
                    >
                      <service.icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="font-title text-title-lg text-on-surface">
                      {text.title}
                    </h3>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {text.description}
                  </p>
                  <footer className="mt-auto pt-gutter-sm">
                    <a
                      href={whatsappLink(text.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90"
                    >
                      <MessageCircle size={18} aria-hidden="true" />
                      <span>{t.services.schedule}</span>
                    </a>
                  </footer>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
