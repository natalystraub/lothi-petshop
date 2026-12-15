const BENEFITS = [
  {
    text: 'Atendimento próximo e atencioso.',
    icon: 'support_agent',
    filled: false,
    iconWrapper: 'bg-secondary-container text-on-secondary-container',
  },
  {
    text: 'Produtos para cães e gatos.',
    icon: 'pets',
    filled: true,
    iconWrapper: 'bg-primary-container text-primary',
  },
  {
    text: 'Preços que cabem no seu bolso.',
    icon: 'savings',
    filled: false,
    iconWrapper: 'bg-secondary-container text-on-secondary-container',
  },
  {
    text: 'Cuidado e respeito pelos animais.',
    icon: 'favorite',
    filled: true,
    iconWrapper: 'bg-primary-container text-primary',
  },
]

function Differentials() {
  return (
    <section
      id="diferenciais"
      className="py-gutter-2xl lg:py-section bg-primary text-on-primary"
    >
      <div className="max-w-[1280px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-secondary-container uppercase tracking-wider">
            Nossos Diferenciais
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
            Por que escolher a LOTHI PET?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {BENEFITS.map((benefit) => (
            <div
              key={benefit.text}
              className="bg-surface text-on-surface rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm"
            >
              <span
                className={`w-12 h-12 rounded-full ${benefit.iconWrapper} inline-flex items-center justify-center shrink-0`}
              >
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={
                    benefit.filled
                      ? { fontVariationSettings: "'FILL' 1" }
                      : undefined
                  }
                  aria-hidden="true"
                >
                  {benefit.icon}
                </span>
              </span>
              <p className="font-title text-title-md text-on-surface">
                {benefit.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Differentials
