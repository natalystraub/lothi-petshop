import { createContext } from 'react'
import type { Language, Translations } from '../locales'

/** Valor compartilhado pelo provider de idioma. */
export type I18nContextValue = {
  /** Idioma ativo. */
  language: Language
  /** Troca o idioma de toda a página. */
  setLanguage: (language: Language) => void
  /** Textos do idioma ativo, organizados por componente. */
  t: Translations
}

/** Contexto de idioma. Use o hook `useI18n` para acessá-lo. */
export const I18nContext = createContext<I18nContextValue | null>(null)
