import type { Translations } from '../types'

/** Textos de la sección "Servicios". */
export const services: Translations['services'] = {
  label: 'Nuestros Servicios',
  title: 'Cariño y cuidado en cada detalle',
  description: 'Tu mascota merece atención especial. Conoce nuestros servicios.',
  schedule: 'Agendar atención',
  items: {
    bath: {
      title: 'Baño',
      description:
        'Un baño especial para mantener a tu mascota limpia y cómoda.',
      alt: 'Perro feliz recibiendo un baño con espuma suave y cuidado',
      whatsappMessage: '¡Hola! Me gustaría agendar un Baño en LOTHI PET.',
    },
    grooming: {
      title: 'Peluquería',
      description:
        'Cuidados del pelaje para que tu mascota esté aún más cómoda.',
      alt: 'Perro tranquilo siendo cepillado y arreglado con atención',
      whatsappMessage: '¡Hola! Me gustaría agendar Peluquería en LOTHI PET.',
    },
    nails: {
      title: 'Corte de uñas',
      description: 'Higiene y cuidado para el bienestar de tu mejor amigo.',
      alt: 'Profesional cortando con delicadeza las uñas de una mascota',
      whatsappMessage:
        '¡Hola! Me gustaría agendar Corte de uñas en LOTHI PET.',
    },
  },
}
