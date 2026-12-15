import { useContext } from 'react'
import { I18nContext, type I18nContextValue } from './context'

/**
 * Acessa o idioma ativo e os textos traduzidos.
 *
 * @returns `t` (textos por componente, ex.: `t.hero.title`), `language` e
 * `setLanguage`.
 * @throws Se usado fora do `I18nProvider`.
 */
export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n deve ser usado dentro de <I18nProvider>.')
  }
  return context
}
