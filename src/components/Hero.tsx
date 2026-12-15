import { Bath, Heart, MessageCircle, ShoppingBag } from 'lucide-react'
import heroImage from '../assets/hero.jpg'
import { whatsappLink } from '../data/whatsapp'
import { useI18n } from '../i18n/useI18n'

/** Destaques abaixo dos botões: ícone e chave do texto em `t.hero.highlights`. */
const HIGHLIGHTS = [
  { icon: ShoppingBag, key: 'products' },
  { icon: Bath, key: 'grooming' },
] as const

/**
 * Seção principal da página (`#inicio`): selo, título, botões de ação,
 * destaques rápidos e a foto de capa.
 *
 * @returns A seção do hero.
 */
function Hero() {
  const { t } = useI18n()

  return (
    <section id="inicio" className="py-gutter-2xl lg:py-section">
      <div className="max-w-[1280px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl lg:gap-gutter-2xl">
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-secondary-container text-on-secondary-container border border-outline-variant">
              <Heart size={18} className="text-primary" fill="currentColor" aria-hidden="true" />
              <span className="font-label text-label-md">{t.hero.badge}</span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              {t.hero.title}
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
              {t.hero.description}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md w-full sm:w-auto pt-gutter-xs">
              <a
                href="#produtos"
                className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span>{t.hero.productsButton}</span>
              </a>

              <a
                href={whatsappLink(t.hero.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-3 rounded-full bg-secondary text-on-secondary font-label text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
              >
                <MessageCircle size={20} aria-hidden="true" />
                <span>{t.hero.whatsappButton}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-sm border-t border-outline-variant w-full">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.key}
                  className="inline-flex items-center gap-gutter-sm text-on-surface-variant"
                >
                  <item.icon size={20} className="text-primary" aria-hidden="true" />
                  <span className="font-body text-body-sm">
                    {t.hero.highlights[item.key]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div className="rounded-xl overflow-hidden border border-outline-variant shadow-md bg-surface-container-lowest">
                <img
                  src={heroImage}
                  alt={t.hero.imageAlt}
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

export default Hero
