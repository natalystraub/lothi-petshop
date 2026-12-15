import {
  Camera,
  Clock,
  Globe,
  MapPin,
  MessageCircle,
  Phone,
  type LucideIcon,
} from 'lucide-react'
import contactImage from '../assets/contact.jpg'
import { SITE } from '../data/site'
import { FACEBOOK_URL, INSTAGRAM_URL } from '../data/social'
import { whatsappLink } from '../data/whatsapp'
import { useI18n } from '../i18n/useI18n'

/** Busca no Google Maps pelo endereço exibido no cartão. */
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  SITE.city,
)}`

/**
 * Seção "Contato" (`#contato`): chamada, cartões de contato com link, botão do
 * WhatsApp e foto da recepção.
 *
 * @returns A seção de contato.
 */
function Contact() {
  const { t } = useI18n()
  const whatsappUrl = whatsappLink(t.contact.whatsappMessage)

  /** Cartões de contato. Sem `href`, o cartão é só texto (ex.: horário). */
  const details: {
    icon: LucideIcon
    label: string
    value: string
    href?: string
    valueClass?: string
    wide?: boolean
  }[] = [
    {
      icon: Phone,
      label: t.contact.details.whatsapp,
      value: SITE.phone,
      href: whatsappUrl,
      valueClass: 'tabular-nums',
    },
    {
      icon: Camera,
      label: t.contact.details.instagram,
      value: SITE.instagramHandle,
      href: INSTAGRAM_URL,
    },
    {
      icon: Globe,
      label: t.contact.details.facebook,
      value: SITE.facebookName,
      href: FACEBOOK_URL,
    },
    {
      icon: MapPin,
      label: t.contact.details.address,
      value: SITE.city,
      href: MAPS_URL,
    },
    {
      icon: Clock,
      label: t.contact.details.hours,
      value: t.common.hours,
      valueClass: 'text-balance',
      wide: true,
    },
  ]

  return (
    <section id="contato" className="py-gutter-2xl lg:py-section">
      <div className="max-w-[1280px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg sm:p-gutter-xl lg:p-gutter-2xl shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl lg:gap-gutter-2xl">
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-primary uppercase tracking-wider">
                  {t.contact.label}
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                  {t.contact.title}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
                  {t.contact.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {details.map((item) => {
                  const className = `${
                    item.wide ? 'sm:col-span-2 ' : ''
                  }flex items-start gap-gutter-sm p-gutter-md rounded-md bg-surface border border-outline-variant`

                  const content = (
                    <>
                      <item.icon
                        size={22}
                        className="text-primary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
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
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <MessageCircle size={20} aria-hidden="true" />
                  <span>{t.contact.whatsappButton}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface">
                <img
                  src={contactImage}
                  alt={t.contact.photoAlt}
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
