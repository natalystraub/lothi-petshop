import { useRef, useState } from 'react'
import { PRODUCTS, WHATSAPP_NUMBER, type Product } from '../data/products'
import ProductModal from './ProductModal'

function Products() {
  const [selected, setSelected] = useState<Product | null>(null)
  const lastTriggerRef = useRef<HTMLElement | null>(null)

  const openProduct = (product: Product, trigger: HTMLElement) => {
    lastTriggerRef.current = trigger
    setSelected(product)
  }

  // Devolve o foco ao botão que abriu o modal
  const closeProduct = () => {
    setSelected(null)
    lastTriggerRef.current?.focus()
  }

  return (
    <section id="produtos" className="py-gutter-2xl lg:py-section">
      <div className="max-w-[1280px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-primary uppercase tracking-wider">
            Nossos Produtos
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Tudo para o bem-estar do seu pet
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Encontre produtos essenciais para cuidar, alimentar e divertir seu
            melhor amigo.
          </p>
        </div>

        {/* 5 Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
          {PRODUCTS.map((product) => {
            const whatsappMessage = encodeURIComponent(
              `Olá! Tenho interesse em ${product.title} (${product.price}).`,
            )

            return (
              <article
                key={product.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden shadow-sm flex flex-col h-full"
              >
                <button
                  type="button"
                  aria-label={`Ver detalhes de ${product.title}`}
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
                      onClick={(event) =>
                        openProduct(product, event.currentTarget)
                      }
                      className="w-full inline-flex items-center justify-center gap-gutter-xs min-h-[40px] px-gutter-md py-2 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-primary-container hover:text-primary"
                    >
                      <span
                        className="material-symbols-outlined text-[18px]"
                        aria-hidden="true"
                      >
                        visibility
                      </span>
                      <span>Ver detalhes</span>
                    </button>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-md py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md transition-colors duration-state-change ease-state-change hover:opacity-90"
                    >
                      <span
                        className="material-symbols-outlined text-[18px]"
                        aria-hidden="true"
                      >
                        chat
                      </span>
                      <span>Tenho interesse</span>
                    </a>
                  </footer>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {selected && <ProductModal product={selected} onClose={closeProduct} />}
    </section>
  )
}

export default Products
