import { BadgeCheck, Heart, PiggyBank } from 'lucide-react'
import aboutImage from '../assets/session1.jpg'
import { useI18n } from '../i18n/useI18n'

/** Cards de valores: chave do texto em `t.about.values` e aparência do ícone. */
const VALUE_PROPS = [
  {
    key: 'care',
    icon: Heart,
    filled: true,
    iconWrapper: 'bg-primary-container text-primary',
  },
  {
    key: 'prices',
    icon: PiggyBank,
    filled: false,
    iconWrapper: 'bg-secondary-container text-on-secondary-container',
  },
  {
    key: 'quality',
    icon: BadgeCheck,
    filled: false,
    iconWrapper: 'bg-primary-container text-primary',
  },
] as const

/**
 * Seção "Quem somos" (`#quem-somos`): foto, texto institucional e os três
 * cards de valores.
 *
 * @returns A seção sobre a loja.
 */
function About() {
  const { t } = useI18n()

  return (
    <section
      id="quem-somos"
      className="py-gutter-2xl lg:py-section bg-surface-container-lowest border-y border-outline-variant"
    >
      <div className="max-w-[1280px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl lg:gap-gutter-2xl">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-xl overflow-hidden border border-outline-variant shadow-sm bg-surface">
              <img
                src={aboutImage}
                alt={t.about.imageAlt}
                className="w-full aspect-[4/3] object-cover block"
              />
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-primary uppercase tracking-wider">
                {t.about.label}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                {t.about.title}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
                {t.about.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-sm">
              {VALUE_PROPS.map((item) => (
                <article
                  key={item.key}
                  className="bg-surface border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm"
                >
                  <span
                    className={`w-10 h-10 rounded-full ${item.iconWrapper} inline-flex items-center justify-center shrink-0`}
                  >
                    <item.icon
                      size={20}
                      fill={item.filled ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    />
                  </span>
                  <h3 className="font-title text-title-md text-on-surface">
                    {t.about.values[item.key]}
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
