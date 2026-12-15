import { Headset, Heart, PawPrint, PiggyBank } from 'lucide-react'
import { useI18n } from '../i18n/useI18n'

/** Benefícios: chave do texto em `t.differentials.items` e aparência do ícone. */
const BENEFITS = [
  {
    key: 'support',
    icon: Headset,
    filled: false,
    iconWrapper: 'bg-secondary-container text-on-secondary-container',
  },
  {
    key: 'products',
    icon: PawPrint,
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
    key: 'care',
    icon: Heart,
    filled: true,
    iconWrapper: 'bg-primary-container text-primary',
  },
] as const

/**
 * Faixa verde "Diferenciais" (`#diferenciais`) com os quatro benefícios da
 * loja.
 *
 * @returns A seção de diferenciais.
 */
function Differentials() {
  const { t } = useI18n()

  return (
    <section
      id="diferenciais"
      className="py-gutter-2xl lg:py-section bg-primary text-on-primary"
    >
      <div className="max-w-[1280px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-secondary-container uppercase tracking-wider">
            {t.differentials.label}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
            {t.differentials.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {BENEFITS.map((benefit) => (
            <div
              key={benefit.key}
              className="bg-surface text-on-surface rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm"
            >
              <span
                className={`w-12 h-12 rounded-full ${benefit.iconWrapper} inline-flex items-center justify-center shrink-0`}
              >
                <benefit.icon
                  size={24}
                  fill={benefit.filled ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
              </span>
              <p className="font-title text-title-md text-on-surface">
                {t.differentials.items[benefit.key]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Differentials
