import racaoDogImage from '../assets/racao-dog.jpg'
import racaoGatoImage from '../assets/racao-gato.jpg'
import caminhaImage from '../assets/caminha.jpg'
import brinquedoImage from '../assets/brinquedo.jpg'
import higieneImage from '../assets/higiene.jpg'

/** Identificador de cada produto (também a chave em `t.products.items`). */
export type ProductId =
  | 'racao-caes'
  | 'racao-gatos'
  | 'caminha-pet'
  | 'brinquedo-interativo'
  | 'kit-higiene'

/** Dados do produto que não mudam com o idioma. */
export type Product = {
  id: ProductId
  price: string
  image: string
  /** O subtítulo do card usa text-balance apenas neste produto, como na referência */
  balanceSummary?: boolean
}

/** Textos traduzidos de um produto (vêm de `t.products.items`). */
export type ProductText = {
  category: string
  title: string
  summary: string
  alt: string
  description: string
  specs: string[]
}

/** Produto pronto para exibição: dados fixos mais textos do idioma ativo. */
export type LocalizedProduct = Product & ProductText

/** Catálogo de produtos, na ordem em que aparecem na página. */
export const PRODUCTS: Product[] = [
  { id: 'racao-caes', price: 'R$ 89,90', image: racaoDogImage },
  { id: 'racao-gatos', price: 'R$ 69,90', image: racaoGatoImage },
  { id: 'caminha-pet', price: 'R$ 79,90', image: caminhaImage },
  {
    id: 'brinquedo-interativo',
    price: 'R$ 24,90',
    image: brinquedoImage,
    balanceSummary: true,
  },
  { id: 'kit-higiene', price: 'R$ 39,90', image: higieneImage },
]
