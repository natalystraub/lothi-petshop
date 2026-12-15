import { useEffect, useState, type ReactNode } from 'react'
import {
  DEFAULT_LANGUAGE,
  HTML_LANG,
  translations,
  type Language,
} from '../locales'
import { I18nContext } from './context'

type I18nProviderProps = {
  children: ReactNode
}

/**
 * Disponibiliza o idioma ativo e seus textos para toda a aplicação, e mantém
 * o `lang` do `<html>` e o título da aba em sincronia com o idioma.
 *
 * @param props.children Árvore que poderá usar o hook `useI18n`.
 * @returns O provider de idioma envolvendo os filhos.
 */
function I18nProvider({ children }: I18nProviderProps) {
  const [language, setLanguage] = useState<Language>(DEFAULT_LANGUAGE)
  const t = translations[language]

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[language]
    document.title = t.meta.title
  }, [language, t])

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export default I18nProvider
