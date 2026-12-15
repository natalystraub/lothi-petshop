import type { Translations } from '../types'

/** Textos de la sección "Productos", las tarjetas y el modal de detalles. */
export const products: Translations['products'] = {
  label: 'Nuestros Productos',
  title: 'Todo para el bienestar de tu mascota',
  description:
    'Encuentra productos esenciales para cuidar, alimentar y divertir a tu mejor amigo.',
  viewDetails: 'Ver detalles',
  interest: 'Me interesa',
  viewDetailsOf: (title) => `Ver detalles de ${title}`,
  whatsappMessage: (title, price) =>
    `¡Hola! Me interesa ${title} (${price}).`,
  modal: {
    closeLabel: 'Cerrar detalles del producto',
    close: 'Cerrar',
    interest: 'Me interesa',
    whatsappMessage: (title, price) =>
      `¡Hola! Vi los detalles de ${title} (${price}) y me interesa.`,
  },
  items: {
    'racao-caes': {
      category: 'Alimentación • Perros',
      title: 'Alimento para perros',
      summary: 'Nutrición y calidad para el día a día.',
      alt: 'Alimento para perros en empaque y un plato con croquetas nutritivas',
      description:
        'Alimento completo y balanceado con proteínas seleccionadas, vitaminas y minerales para mantener la energía, la digestión saludable y el pelaje hermoso de tu perro todos los días.',
      specs: [
        'Indicado para: Perros adultos de todos los tamaños',
        'Presentación: Paquete económico de 10 kg',
        'Beneficio: Sin colorantes artificiales y alta digestibilidad',
      ],
    },
    'racao-gatos': {
      category: 'Alimentación • Gatos',
      title: 'Alimento para gatos',
      summary: 'Alimentación completa para tu felino.',
      alt: 'Alimento para gatos en empaque y un plato para felinos',
      description:
        'Fórmula pensada para la rutina de los felinos, con taurina, omega 3 y 6 y control del pH urinario para apoyar la salud y la vitalidad de tu gato.',
      specs: [
        'Indicado para: Gatos adultos castrados y no castrados',
        'Presentación: Paquete de 5 kg con cierre práctico',
        'Beneficio: Sabor pollo y pescado con alta palatabilidad',
      ],
    },
    'caminha-pet': {
      category: 'Comodidad • Perros y Gatos',
      title: 'Cama para mascotas',
      summary: 'Comodidad para los momentos de descanso.',
      alt: 'Cama para mascotas suave y cómoda en tonos naturales',
      description:
        'Cama acogedora con relleno suave, bordes elevados para apoyar la cabeza y tela transpirable fácil de limpiar en el día a día.',
      specs: [
        'Indicado para: Perros pequeños/medianos y gatos',
        'Dimensiones: 60 cm × 50 cm (forma anatómica)',
        'Diferencial: Base impermeable y funda lavable',
      ],
    },
    'brinquedo-interativo': {
      category: 'Diversión • Perros y Gatos',
      title: 'Juguete interactivo',
      summary: 'Diversión y estímulo para tu mascota.',
      alt: 'Juguete interactivo para perros y gatos de cuerda y caucho',
      description:
        'Conjunto con pelota interactiva dispensadora de premios y cuerda de algodón resistente para estimular el razonamiento, aliviar el estrés y gastar energía con seguridad.',
      specs: [
        'Indicado para: Cachorros y adultos activos',
        'Material: Caucho no tóxico y cuerda de algodón natural',
        'Beneficio: Ayuda a la limpieza suave de los dientes',
      ],
    },
    'kit-higiene': {
      category: 'Higiene • Perros y Gatos',
      title: 'Kit de higiene',
      summary: 'Cuidados esenciales para la rutina.',
      alt: 'Kit de higiene para mascotas con champú suave, cepillo y toalla',
      description:
        'Todo lo que necesitas para mantener el baño y el cepillado en casa: champú neutro suave, cepillo suave desenredante y toalla absorbente.',
      specs: [
        'Indicado para: Uso frecuente en perros y gatos',
        'Contenido: 1 champú de 500 ml, 1 cepillo y 1 toalla',
        'Diferencial: Fórmula suave que no irrita los ojos',
      ],
    },
  },
}
