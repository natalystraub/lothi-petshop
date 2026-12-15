import type { Translations } from '../types'

/** "Services" section texts. */
export const services: Translations['services'] = {
  label: 'Our Services',
  title: 'Affection and care in every detail',
  description: 'Your pet deserves special attention. Meet our services.',
  schedule: 'Book an appointment',
  items: {
    bath: {
      title: 'Bath',
      description: 'A special bath to keep your pet clean and comfortable.',
      alt: 'Happy dog getting a bath with gentle foam and care',
      whatsappMessage: 'Hello! I would like to book a Bath at LOTHI PET.',
    },
    grooming: {
      title: 'Grooming',
      description: 'Coat care to make your pet even more comfortable.',
      alt: 'Calm dog being brushed and groomed with attention',
      whatsappMessage: 'Hello! I would like to book Grooming at LOTHI PET.',
    },
    nails: {
      title: 'Nail trimming',
      description: 'Hygiene and care for your best friend’s well-being.',
      alt: 'Professional gently trimming a pet’s nails',
      whatsappMessage:
        'Hello! I would like to book Nail trimming at LOTHI PET.',
    },
  },
}
