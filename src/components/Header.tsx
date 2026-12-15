import { useEffect, useState } from 'react'
import { whatsappLink } from '../data/whatsapp'

const WHATSAPP_URL = whatsappLink(
  'Olá! Gostaria de saber mais sobre a LOTHI PET.',
)

const NAV_ITEMS = [
  { href: '#inicio', label: 'Início', icon: 'home' },
  { href: '#quem-somos', label: 'Quem Somos', icon: 'favorite' },
  { href: '#produtos', label: 'Produtos', icon: 'shopping_bag' },
  { href: '#servicos', label: 'Serviços', icon: 'bathtub' },
  { href: '#contato', label: 'Contato', icon: 'call' },
]

const FILLED_ICON = { fontVariationSettings: "'FILL' 1" }

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  // Esc fecha o menu e a página não rola enquanto ele está aberto
  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-50 bg-surface-container-lowest border-b border-outline-variant shadow-sm">
      <div className="max-w-[1280px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
        {/* Brand Logo */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-gutter-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1 py-1"
        >
          <span className="w-9 h-9 rounded-full bg-primary text-on-primary inline-flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-[20px]"
              style={FILLED_ICON}
              aria-hidden="true"
            >
              pets
            </span>
          </span>
          <span className="font-headline text-title-lg text-primary tracking-tight">
            LOTHI PET
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-gutter-xl"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change ease-state-change"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-gutter-sm">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              chat
            </span>
            <span>Fale conosco</span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            aria-label={
              menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-outline-variant text-on-surface transition-colors duration-state-change ease-state-change hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span
              className="material-symbols-outlined text-[24px]"
              aria-hidden="true"
            >
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação mobile"
        hidden={!menuOpen}
        onClick={closeMenu}
        className="lg:hidden fixed inset-0 z-50 bg-on-surface/60 flex justify-end"
      >
        <div
          onClick={(event) => event.stopPropagation()}
          className="w-full max-w-[320px] min-h-screen bg-surface-container-lowest border-l border-outline-variant shadow-lg flex flex-col justify-between p-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-lg">
            {/* Drawer Header */}
            <div className="flex items-center justify-between gap-gutter-sm pb-gutter-md border-b border-outline-variant">
              <a
                href="#inicio"
                onClick={closeMenu}
                className="inline-flex items-center gap-gutter-sm"
              >
                <span className="w-9 h-9 rounded-full bg-primary text-on-primary inline-flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={FILLED_ICON}
                    aria-hidden="true"
                  >
                    pets
                  </span>
                </span>
                <span className="font-headline text-title-lg text-primary">
                  LOTHI PET
                </span>
              </a>
              <button
                type="button"
                aria-label="Fechar menu de navegação"
                onClick={closeMenu}
                className="w-10 h-10 rounded-full bg-surface border border-outline-variant text-on-surface inline-flex items-center justify-center transition-colors duration-state-change ease-state-change hover:bg-primary-container hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span
                  className="material-symbols-outlined text-[22px]"
                  aria-hidden="true"
                >
                  close
                </span>
              </button>
            </div>

            {/* Drawer Navigation Links */}
            <nav
              aria-label="Navegação mobile"
              className="flex flex-col gap-gutter-xs"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="min-h-[44px] px-gutter-md flex items-center gap-gutter-sm rounded-md font-label text-label-lg text-on-surface hover:bg-primary-container hover:text-primary transition-colors duration-state-change ease-state-change"
                >
                  <span
                    className="material-symbols-outlined text-[20px] text-primary"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Drawer Footer */}
          <div className="flex flex-col gap-gutter-md pt-gutter-lg border-t border-outline-variant">
            <div className="bg-surface border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-primary">
                Curitiba - PR
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Segunda a sábado, das 9h às 18h.
              </span>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:opacity-90"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                aria-hidden="true"
              >
                chat
              </span>
              <span>Fale conosco</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
