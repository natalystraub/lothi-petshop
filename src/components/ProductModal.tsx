import { useEffect, useRef } from 'react'
import { WHATSAPP_NUMBER, type Product } from '../data/products'

type ProductModalProps = {
  product: Product
  onClose: () => void
}

function ProductModal({ product, onClose }: ProductModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  // Foco no botão de fechar ao abrir, Esc fecha e a página não rola por baixo
  useEffect(() => {
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const whatsappMessage = encodeURIComponent(
    `Olá! Vi os detalhes de ${product.title} (${product.price}) e tenho interesse.`,
  )

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-on-surface/60 flex items-center justify-center p-gutter-md sm:p-gutter-lg"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative bg-surface-container-lowest border border-outline-variant rounded-xl shadow-lg max-w-2xl w-full overflow-hidden"
      >
        {/* Close Icon Button */}
        <button
          ref={closeButtonRef}
          type="button"
          aria-label="Fechar detalhes do produto"
          onClick={onClose}
          className="absolute top-gutter-md right-gutter-md z-10 w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface inline-flex items-center justify-center shadow-sm transition-colors duration-state-change ease-state-change hover:bg-primary-container hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span
            className="material-symbols-outlined text-[20px]"
            aria-hidden="true"
          >
            close
          </span>
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-12">
          {/* Product Image */}
          <div className="sm:col-span-5 bg-surface-container">
            <img
              src={product.image}
              alt={product.alt}
              className="w-full h-full aspect-[4/3] sm:aspect-auto object-cover block"
            />
          </div>

          {/* Product Details */}
          <div className="sm:col-span-7 p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs pr-gutter-xl">
              <span className="self-start inline-flex items-center px-gutter-md py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                {product.category}
              </span>
              <h3
                id="modal-product-title"
                className="font-headline text-headline-sm text-on-surface text-balance"
              >
                {product.title}
              </h3>
              <p className="font-headline text-headline-md text-primary tabular-nums">
                {product.price}
              </p>
            </div>

            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {product.description}
            </p>

            <ul className="flex flex-col gap-gutter-xs bg-surface border border-outline-variant rounded-md p-gutter-md">
              {product.specs.map((spec) => (
                <li
                  key={spec}
                  className="flex items-start gap-gutter-xs font-body text-body-sm text-on-surface"
                >
                  <span
                    className="material-symbols-outlined text-[18px] text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm pt-gutter-xs mt-auto">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  chat
                </span>
                <span>Tenho interesse</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg py-2.5 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-primary-container hover:text-primary"
              >
                <span>Fechar</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
