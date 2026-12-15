import { useRef, useState } from 'react'
import { Eye, MessageCircle } from 'lucide-react'
import {
  PRODUCTS,
  type LocalizedProduct,
  type Product,
} from '../data/products'
import { whatsappLink } from '../data/whatsapp'
import { useI18n } from '../i18n/useI18n'
import ProductModal from './ProductModal'

/**
 * Seção "Produtos" (`#produtos`): grade de cards e modal de detalhes do
 * produto selecionado.
 *
 * @returns A seção de produtos.
 */
function Products() {
  const { t } = useI18n()
  const [selectedId, setSelectedId] = useState<Product['id'] | null>(null)
  const lastTriggerRef = useRef<HTMLElement | null>(null)

  /** Produtos com os textos do idioma ativo. */
  const products: LocalizedProduct[] = PRODUCTS.map((product) => ({
    ...product,
    ...t.products.items[product.id],
  }))
  const selected = products.find((product) => product.id === selectedId)

  /**
   * Abre o modal do produto e guarda o botão clicado para devolver o foco.
   *
   * @param product Produto a exibir.
   * @param trigger Elemento que disparou a abertura.
   */
  const openProduct = (product: Product, trigger: HTMLElement) => {
    lastTriggerRef.current = trigger
    setSelectedId(product.id)
  }

  /** Fecha o modal e devolve o foco ao botão que o abriu. */
  const closeProduct = () => {
    setSelectedId(null)
    lastTriggerRef.current?.focus()
  }

  return (
    <section id="produtos" className="py-gutter-2xl lg:py-section">
      <div className="max-w-[1280px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-primary uppercase tracking-wider">
            {t.products.label}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            {t.products.title}
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {t.products.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
          {products.map((product) => (
            <article
              key={product.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden shadow-sm flex flex-col h-full"
            >
              <button
                type="button"
                aria-label={t.products.viewDetailsOf(product.title)}
                onClick={(event) => openProduct(product, event.currentTarget)}
                className="aspect-[4/3] w-full bg-surface-container overflow-hidden block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <img
                  src={product.image}
                  alt={product.alt}
                  className="w-full h-full object-cover block transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.03]"
                />
              </button>

              <div className="p-gutter-md flex flex-col flex-1 gap-gutter-sm">
                <header>
                  <h3 className="font-title text-title-md text-on-surface">
                    {product.title}
                  </h3>
                  <p
                    className={`font-body text-body-sm text-on-surface-variant mt-1${
                      product.balanceSummary ? ' text-balance' : ''
                    }`}
                  >
                    {product.summary}
                  </p>
                </header>

                <div className="mt-auto pt-gutter-sm">
                  <p className="font-headline text-headline-sm text-primary tabular-nums">
                    {product.price}
                  </p>
                </div>

                <footer className="pt-gutter-xs flex flex-col gap-gutter-md">
                  <button
                    type="button"
                    onClick={(event) => openProduct(product, event.currentTarget)}
                    className="w-full inline-flex items-center justify-center gap-gutter-xs min-h-[40px] px-gutter-md py-2 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-primary-container hover:text-primary"
                  >
                    <Eye size={18} aria-hidden="true" />
                    <span>{t.products.viewDetails}</span>
                  </button>
                  <a
                    href={whatsappLink(
                      t.products.whatsappMessage(product.title, product.price),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-md py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md transition-colors duration-state-change ease-state-change hover:opacity-90"
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    <span>{t.products.interest}</span>
                  </a>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && <ProductModal product={selected} onClose={closeProduct} />}
    </section>
  )
}

export default Products
