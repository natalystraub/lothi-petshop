import { useEffect, useRef } from 'react'
import { CircleCheck, MessageCircle, X } from 'lucide-react'
import { type LocalizedProduct } from '../data/products'
import { whatsappLink } from '../data/whatsapp'
import { useI18n } from '../i18n/useI18n'

type ProductModalProps = {
  product: LocalizedProduct
  onClose: () => void
}

/**
 * Janela com os detalhes de um produto: foto, categoria, preço, descrição,
 * especificações e botão do WhatsApp. Foca o botão de fechar ao abrir, fecha
 * com Esc e trava a rolagem da página enquanto está aberta.
 *
 * @param props.product Produto exibido.
 * @param props.onClose Chamada ao fechar por X, "Fechar", Esc ou clique no fundo.
 * @returns O diálogo de detalhes do produto.
 */
function ProductModal({ product, onClose }: ProductModalProps) {
  const { t } = useI18n()
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeButtonRef.current?.focus()

    /**
     * Fecha o modal ao pressionar Esc.
     *
     * @param event Evento de teclado capturado no documento.
     */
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

  const whatsappUrl = whatsappLink(
    t.products.modal.whatsappMessage(product.title, product.price),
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
        <button
          ref={closeButtonRef}
          type="button"
          aria-label={t.products.modal.closeLabel}
          onClick={onClose}
          className="absolute top-gutter-md right-gutter-md z-10 w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface inline-flex items-center justify-center shadow-sm transition-colors duration-state-change ease-state-change hover:bg-primary-container hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-12">
          <div className="sm:col-span-5 bg-surface-container">
            <img
              src={product.image}
              alt={product.alt}
              className="w-full h-full aspect-[4/3] sm:aspect-auto object-cover block"
            />
          </div>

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
                  <CircleCheck size={18} className="text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm pt-gutter-xs mt-auto">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>{t.products.modal.interest}</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg py-2.5 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-primary-container hover:text-primary"
              >
                <span>{t.products.modal.close}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
