import contactImage from '../assets/contact.jpg'
import { whatsappLink } from '../data/whatsapp'

const WHATSAPP_URL = whatsappLink(
  'Olá! Gostaria de conversar com a equipe da LOTHI PET.',
)

// Destinos dos cartões. Instagram e Facebook seguem os links do rodapé da
// referência (code.html) e devem ser trocados pelos perfis reais da loja.
const INSTAGRAM_URL = 'https://instagram.com/lothipet'
const FACEBOOK_URL = 'https://facebook.com'
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  'Curitiba - PR',
)}`

type ContactDetail = {
  icon: string
  label: string
  value: string
  /** Sem href, o cartão é só texto (ex.: horário de atendimento) */
  href?: string
  valueClass?: string
  wide?: boolean
}

const CONTACT_DETAILS: ContactDetail[] = [
  {
    icon: 'call',
    label: 'WhatsApp',
    value: '(41) 99999-9999',
    href: WHATSAPP_URL,
    valueClass: 'tabular-nums',
  },
  {
    icon: 'photo_camera',
    label: 'Instagram',
    value: '@lothipet',
    href: INSTAGRAM_URL,
  },
  {
    icon: 'public',
    label: 'Facebook',
    value: 'LOTHI PET',
    href: FACEBOOK_URL,
  },
  {
    icon: 'location_on',
    label: 'Endereço',
    value: 'Curitiba - PR',
    href: MAPS_URL,
  },
  {
    icon: 'schedule',
    label: 'Horário de atendimento',
    value: 'Segunda a sábado, das 9h às 18h.',
    valueClass: 'text-balance',
    wide: true,
  },
]

function Contact() {
  return (
    <section id="contato" className="py-gutter-2xl lg:py-section">
      <div className="max-w-[1280px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg sm:p-gutter-xl lg:p-gutter-2xl shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl lg:gap-gutter-2xl">
            {/* Contact Info */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-primary uppercase tracking-wider">
                  Contato
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                  Vamos cuidar juntos de quem você ama?
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
                  Entre em contato com a nossa equipe. Será um prazer atender
                  você e seu pet!
                </p>
              </div>

              {/* Contact Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {CONTACT_DETAILS.map((item) => {
                  const className = `${
                    item.wide ? 'sm:col-span-2 ' : ''
                  }flex items-start gap-gutter-sm p-gutter-md rounded-md bg-surface border border-outline-variant`

                  const content = (
                    <>
                      <span
                        className="material-symbols-outlined text-[22px] text-primary shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <div className="flex flex-col">
                        <span className="font-label text-label-sm text-on-surface-variant">
                          {item.label}
                        </span>
                        <span
                          className={`font-title text-title-md text-on-surface${
                            item.valueClass ? ` ${item.valueClass}` : ''
                          }`}
                        >
                          {item.value}
                        </span>
                      </div>
                    </>
                  )

                  if (!item.href) {
                    return (
                      <div key={item.label} className={className}>
                        {content}
                      </div>
                    )
                  }

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${className} transition-colors duration-state-change ease-state-change hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
                    >
                      {content}
                    </a>
                  )
                })}
              </div>

              <div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span
                    className="material-symbols-outlined text-[20px]"
                    aria-hidden="true"
                  >
                    chat
                  </span>
                  <span>Fale com a gente</span>
                </a>
              </div>
            </div>

            {/* Contact Photo */}
            <div className="lg:col-span-5">
              <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface">
                <img
                  src={contactImage}
                  alt="Cachorro e gato acolhedores na recepção iluminada da LOTHI PET"
                  className="w-full aspect-[4/3] object-cover block"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
