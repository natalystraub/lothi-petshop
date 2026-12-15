import type { Translations } from '../types'

/** Textos del pie de página. */
export const footer: Translations['footer'] = {
  tagline: 'Cuidado que viene del corazón.',
  navAriaLabel: 'Navegación del pie de página',
  instagramLabel: 'Instagram de LOTHI PET',
  facebookLabel: 'Facebook de LOTHI PET',
  copyright: '© 2026 LOTHI PET. Todos los derechos reservados.',
  location: (city) => `${city} • Atención por WhatsApp`,
}
