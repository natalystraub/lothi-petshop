import { useEffect, useState } from 'react'
import { Menu, MessageCircle, PawPrint, X } from 'lucide-react'
import { NAV_ITEMS } from '../data/nav'
import { SITE } from '../data/site'
import { whatsappLink } from '../data/whatsapp'
import { useI18n } from '../i18n/useI18n'

/**
 * Cabeçalho fixo no topo com logo, navegação desktop, botão do WhatsApp e
 * menu lateral para telas pequenas. Com o menu aberto, a página não rola e
 * a tecla Esc fecha o menu.
 *
 * @returns O cabeçalho da página.
 */
function Header() {
  const { t } = useI18n()
  const [menuOpen, setMenuOpen] = useState(false)
  const whatsappUrl = whatsappLink(t.header.whatsappMessage)

  /** Fecha o menu mobile. */
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return

    /**
     * Fecha o menu ao pressionar Esc.
     *
     * @param event Evento de teclado capturado no documento.
     */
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
        <a
          href="#inicio"
          className="inline-flex items-center gap-gutter-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1 py-1"
        >
          <span className="w-9 h-9 rounded-full bg-primary text-on-primary inline-flex items-center justify-center shrink-0">
            <PawPrint size={20} fill="currentColor" aria-hidden="true" />
          </span>
          <span className="font-headline text-title-lg text-primary tracking-tight">
            {SITE.name}
          </span>
        </a>

        <nav
          aria-label={t.header.navAriaLabel}
          className="hidden lg:flex items-center gap-gutter-xl"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change ease-state-change"
            >
              {t.common.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <MessageCircle size={20} aria-hidden="true" />
            <span>{t.header.whatsappButton}</span>
          </a>

          <button
            type="button"
            aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-outline-variant text-on-surface transition-colors duration-state-change ease-state-change hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {menuOpen ? (
              <X size={24} aria-hidden="true" />
            ) : (
              <Menu size={24} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t.header.mobileMenuLabel}
        hidden={!menuOpen}
        onClick={closeMenu}
        className="lg:hidden fixed inset-0 z-50 bg-on-surface/60 flex justify-end"
      >
        <div
          onClick={(event) => event.stopPropagation()}
          className="w-full max-w-[320px] min-h-screen bg-surface-container-lowest border-l border-outline-variant shadow-lg flex flex-col justify-between p-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between gap-gutter-sm pb-gutter-md border-b border-outline-variant">
              <a
                href="#inicio"
                onClick={closeMenu}
                className="inline-flex items-center gap-gutter-sm"
              >
                <span className="w-9 h-9 rounded-full bg-primary text-on-primary inline-flex items-center justify-center shrink-0">
                  <PawPrint size={20} fill="currentColor" aria-hidden="true" />
                </span>
                <span className="font-headline text-title-lg text-primary">
                  {SITE.name}
                </span>
              </a>
              <button
                type="button"
                aria-label={t.header.closeMenu}
                onClick={closeMenu}
                className="w-10 h-10 rounded-full bg-surface border border-outline-variant text-on-surface inline-flex items-center justify-center transition-colors duration-state-change ease-state-change hover:bg-primary-container hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label={t.header.mobileNavAriaLabel}
              className="flex flex-col gap-gutter-xs"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="min-h-[44px] px-gutter-md flex items-center gap-gutter-sm rounded-md font-label text-label-lg text-on-surface hover:bg-primary-container hover:text-primary transition-colors duration-state-change ease-state-change"
                >
                  <item.icon size={20} className="text-primary" aria-hidden="true" />
                  <span>{t.common.nav[item.key]}</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-gutter-md pt-gutter-lg border-t border-outline-variant">
            <div className="bg-surface border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-primary">
                {SITE.city}
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                {t.common.hours}
              </span>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:opacity-90"
            >
              <MessageCircle size={20} aria-hidden="true" />
              <span>{t.header.whatsappButton}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
