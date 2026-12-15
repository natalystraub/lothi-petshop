import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../data/whatsapp'
import { useI18n } from '../i18n/useI18n'

/**
 * Botão flutuante fixo no canto inferior direito que abre uma conversa no
 * WhatsApp. No mobile mostra só o ícone; a partir de `sm` mostra também o
 * texto.
 *
 * @returns O link flutuante do WhatsApp.
 */
function WhatsAppButton() {
  const { t } = useI18n()

  return (
    <a
      href={whatsappLink(t.whatsappButton.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsappButton.ariaLabel}
      className="fixed bottom-gutter-lg right-gutter-lg z-40 inline-flex items-center justify-center gap-gutter-sm w-14 h-14 sm:w-auto sm:h-auto sm:min-h-[52px] sm:px-gutter-lg sm:py-3 rounded-full bg-primary text-on-primary shadow-lg border border-outline-variant transition-transform duration-state-change ease-state-change hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <MessageCircle size={24} aria-hidden="true" />
      <span className="hidden sm:inline font-label text-label-lg">
        {t.whatsappButton.label}
      </span>
    </a>
  )
}

export default WhatsAppButton
