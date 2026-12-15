import aboutImage from '../assets/session1.jpg'

const VALUE_PROPS = [
  {
    title: 'Cuidado e carinho',
    icon: 'favorite',
    filled: true,
    iconWrapper: 'bg-primary-container text-primary',
  },
  {
    title: 'Preços acessíveis',
    icon: 'savings',
    filled: false,
    iconWrapper: 'bg-secondary-container text-on-secondary-container',
  },
  {
    title: 'Qualidade e confiança',
    icon: 'verified',
    filled: true,
    iconWrapper: 'bg-primary-container text-primary',
  },
]

function About() {
  return (
    <section
      id="quem-somos"
      className="py-gutter-2xl lg:py-section bg-surface-container-lowest border-y border-outline-variant"
    >
      <div className="max-w-[1280px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl lg:gap-gutter-2xl">
          {/* About Image */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-xl overflow-hidden border border-outline-variant shadow-sm bg-surface">
              <img
                src={aboutImage}
                alt="Tutora sorridente abraçando com carinho seu cachorro em um ambiente acolhedor"
                className="w-full aspect-[4/3] object-cover block"
              />
            </div>
          </div>

          {/* About Copy & Value Props */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-primary uppercase tracking-wider">
                Quem Somos
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Mais que uma pet shop, um lugar de cuidado.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
                Na LOTHI PET, acreditamos que os pets fazem parte da família.
                Por isso, reunimos produtos e serviços pensados para oferecer
                bem-estar, carinho e praticidade no dia a dia de quem ama seus
                animais.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-sm">
              {VALUE_PROPS.map((item) => (
                <article
                  key={item.title}
                  className="bg-surface border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm"
                >
                  <span
                    className={`w-10 h-10 rounded-full ${item.iconWrapper} inline-flex items-center justify-center shrink-0`}
                  >
                    <span
                      className="material-symbols-outlined text-[20px]"
                      style={
                        item.filled
                          ? { fontVariationSettings: "'FILL' 1" }
                          : undefined
                      }
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                  </span>
                  <h3 className="font-title text-title-md text-on-surface">
                    {item.title}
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
