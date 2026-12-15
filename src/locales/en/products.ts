import type { Translations } from '../types'

/** "Products" section, cards and details modal texts. */
export const products: Translations['products'] = {
  label: 'Our Products',
  title: 'Everything for your pet’s well-being',
  description:
    'Find essential products to care for, feed and entertain your best friend.',
  viewDetails: 'View details',
  interest: 'I’m interested',
  viewDetailsOf: (title) => `View details of ${title}`,
  whatsappMessage: (title, price) =>
    `Hello! I am interested in ${title} (${price}).`,
  modal: {
    closeLabel: 'Close product details',
    close: 'Close',
    interest: 'I’m interested',
    whatsappMessage: (title, price) =>
      `Hello! I saw the details of ${title} (${price}) and I am interested.`,
  },
  items: {
    'racao-caes': {
      category: 'Food • Dogs',
      title: 'Dog food',
      summary: 'Nutrition and quality for everyday life.',
      alt: 'Dog food in a package and a bowl with nutritious kibble',
      description:
        'Complete, balanced food with selected proteins, vitamins and minerals to keep your dog’s energy up, digestion healthy and coat beautiful every day.',
      specs: [
        'For: Adult dogs of all sizes',
        'Package: Economy pack of 10 kg',
        'Benefit: No artificial colors and high digestibility',
      ],
    },
    'racao-gatos': {
      category: 'Food • Cats',
      title: 'Cat food',
      summary: 'Complete nutrition for your feline.',
      alt: 'Cat food in a package and a bowl for felines',
      description:
        'A formula designed for the feline routine, with taurine, omega 3 and 6 and urinary pH control to support your cat’s health and vitality.',
      specs: [
        'For: Neutered and non-neutered adult cats',
        'Package: 5 kg pack with a practical zipper',
        'Benefit: Chicken and fish flavor with high palatability',
      ],
    },
    'caminha-pet': {
      category: 'Comfort • Dogs and Cats',
      title: 'Pet bed',
      summary: 'Comfort for resting moments.',
      alt: 'Soft and comfortable pet bed in natural tones',
      description:
        'Cozy bed with soft filling, raised edges to support the head and breathable fabric that is easy to clean every day.',
      specs: [
        'For: Small/medium dogs and cats',
        'Dimensions: 60 cm × 50 cm (anatomical shape)',
        'Feature: Waterproof base and washable cover',
      ],
    },
    'brinquedo-interativo': {
      category: 'Fun • Dogs and Cats',
      title: 'Interactive toy',
      summary: 'Fun and stimulation for your pet.',
      alt: 'Interactive toy for dogs and cats made of rope and rubber',
      description:
        'Set with an interactive treat-dispensing ball and a durable cotton rope to stimulate thinking, relieve stress and burn energy safely.',
      specs: [
        'For: Puppies and active adults',
        'Material: Non-toxic rubber and natural cotton rope',
        'Benefit: Helps with gentle teeth cleaning',
      ],
    },
    'kit-higiene': {
      category: 'Hygiene • Dogs and Cats',
      title: 'Hygiene kit',
      summary: 'Essential care for the routine.',
      alt: 'Pet hygiene kit with gentle shampoo, brush and towel',
      description:
        'Everything you need to keep bathing and brushing at home: gentle neutral shampoo, soft detangling brush and absorbent towel.',
      specs: [
        'For: Frequent use on dogs and cats',
        'Contents: 1 shampoo 500 ml, 1 brush and 1 towel',
        'Feature: Gentle formula that does not sting the eyes',
      ],
    },
  },
}
