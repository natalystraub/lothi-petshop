import { en } from './en'
import { es } from './es'
import { pt } from './pt'
import type { Translations } from './types'

/** Idiomas disponíveis. */
export const LANGUAGES = ['pt', 'en', 'es'] as const

/** Código de um idioma disponível. */
export type Language = (typeof LANGUAGES)[number]

/** Idioma exibido quando nenhum outro é escolhido. */
export const DEFAULT_LANGUAGE: Language = 'pt'

/** Valor do atributo `lang` do `<html>` para cada idioma. */
export const HTML_LANG: Record<Language, string> = {
  pt: 'pt-BR',
  en: 'en',
  es: 'es',
}

/** Todos os textos, indexados pelo código do idioma. */
export const translations: Record<Language, Translations> = { pt, en, es }

export type { Translations }
