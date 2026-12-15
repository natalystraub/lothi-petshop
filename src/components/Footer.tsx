import { PawPrint } from 'lucide-react'
import { NAV_ITEMS } from '../data/nav'
import { SITE } from '../data/site'
import { FACEBOOK_URL, INSTAGRAM_URL } from '../data/social'
import { useI18n } from '../i18n/useI18n'

const SOCIAL_LINK_CLASS =
  'w-10 h-10 rounded-full bg-surface border border-outline-variant text-on-surface inline-flex items-center justify-center transition-colors duration-state-change ease-state-change hover:bg-primary-container hover:text-primary'

const SVG_PROPS = {
  className: 'w-5 h-5',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const

/**
 * Rodapé com logo, navegação, links de redes sociais e informações de
 * copyright.
 *
 * @returns O rodapé da página.
 */
function Footer() {
  const { t } = useI18n()

  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant py-gutter-xl">
      <div className="max-w-[1280px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <a href="#inicio" className="inline-flex items-center gap-gutter-sm">
              <span className="w-8 h-8 rounded-full bg-primary text-on-primary inline-flex items-center justify-center shrink-0">
                <PawPrint size={18} fill="currentColor" aria-hidden="true" />
              </span>
              <span className="font-headline text-title-lg text-primary">
                {SITE.name}
              </span>
            </a>
            <p className="font-body text-body-sm text-on-surface-variant">
              {t.footer.tagline}
            </p>
          </div>

          <nav
            aria-label={t.footer.navAriaLabel}
            className="flex flex-wrap items-center gap-gutter-md sm:gap-gutter-lg"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-label text-label-md text-on-surface hover:text-primary transition-colors duration-state-change ease-state-change"
              >
                {t.common.nav[item.key]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-gutter-sm">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.instagramLabel}
              className={SOCIAL_LINK_CLASS}
            >
              <svg {...SVG_PROPS}>
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.facebookLabel}
              className={SOCIAL_LINK_CLASS}
            >
              <svg {...SVG_PROPS}>
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="pt-gutter-md border-t border-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-on-surface-variant">
            {t.footer.copyright}
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            {t.footer.location(SITE.city)}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
