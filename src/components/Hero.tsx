import heroImage from '../assets/hero.jpg'
import { whatsappLink } from '../data/whatsapp'

const WHATSAPP_URL = whatsappLink('Olá! Gostaria de falar com a LOTHI PET.')

const HIGHLIGHTS = [
  { icon: 'shopping_bag', text: 'Produtos para cães e gatos' },
  { icon: 'bathtub', text: 'Banho, tosa e corte de unhas' },
]

function Hero() {
  return (
    <section id="inicio" className="py-gutter-2xl lg:py-section">
      <div className="max-w-[1280px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl lg:gap-gutter-2xl">
          {/* Hero Text */}
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-secondary-container text-on-secondary-container border border-outline-variant">
              <span
                className="material-symbols-outlined text-[18px] text-primary"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                favorite
              </span>
              <span className="font-label text-label-md">
                Cuidado que vem do coração.
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Tudo o que seu pet precisa em um só lugar!
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
              Produtos, carinho e cuidado para deixar a vida do seu melhor
              amigo ainda mais feliz.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md w-full sm:w-auto pt-gutter-xs">
              <a
                href="#produtos"
                className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span>Conheça nossos produtos</span>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-3 rounded-full bg-secondary text-on-secondary font-label text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  chat
                </span>
                <span>Fale pelo WhatsApp</span>
              </a>
            </div>

            {/* Quick Value Indicators */}
            <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-sm border-t border-outline-variant w-full">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.icon}
                  className="inline-flex items-center gap-gutter-sm text-on-surface-variant"
                >
                  <span
                    className="material-symbols-outlined text-[20px] text-primary"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="font-body text-body-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="rounded-xl overflow-hidden border border-outline-variant shadow-md bg-surface-container-lowest">
                <img
                  src={heroImage}
                  alt="Cachorro e gato felizes descansando juntos em um ambiente acolhedor e iluminado"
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
