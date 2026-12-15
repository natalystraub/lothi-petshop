import racaoDogImage from '../assets/racao-dog.jpg'
import racaoGatoImage from '../assets/racao-gato.jpg'
import caminhaImage from '../assets/caminha.jpg'
import brinquedoImage from '../assets/brinquedo.jpg'
import higieneImage from '../assets/higiene.jpg'

export const WHATSAPP_NUMBER = '5541999999999'

export type Product = {
  id: string
  category: string
  title: string
  /** Texto curto exibido no card */
  summary: string
  price: string
  image: string
  alt: string
  /** Texto longo exibido no modal de detalhes */
  description: string
  specs: string[]
  /** O subtítulo do card usa text-balance apenas neste produto, como na referência */
  balanceSummary?: boolean
}

export const PRODUCTS: Product[] = [
  {
    id: 'racao-caes',
    category: 'Alimentação • Cães',
    title: 'Ração para cães',
    summary: 'Nutrição e qualidade para o dia a dia.',
    price: 'R$ 89,90',
    image: racaoDogImage,
    alt: 'Ração para cães em embalagem e tigela com grãos nutritivos',
    description:
      'Alimento completo e balanceado com proteínas selecionadas, vitaminas e minerais para manter a energia, a digestão saudável e a pelagem bonita do seu cão todos os dias.',
    specs: [
      'Indicação: Cães adultos de todos os portes',
      'Embalagem: Pacote econômico de 10 kg',
      'Benefício: Sem corantes artificiais e alta digestibilidade',
    ],
  },
  {
    id: 'racao-gatos',
    category: 'Alimentação • Gatos',
    title: 'Ração para gatos',
    summary: 'Alimentação completa para seu felino.',
    price: 'R$ 69,90',
    image: racaoGatoImage,
    alt: 'Ração para gatos em embalagem e tigela para felinos',
    description:
      'Fórmula pensada para a rotina dos felinos, com taurina, ômega 3 e 6 e controle do pH urinário para apoiar a saúde e a vitalidade do seu gato.',
    specs: [
      'Indicação: Gatos adultos castrados e não castrados',
      'Embalagem: Pacote de 5 kg com fecho prático',
      'Benefício: Sabor frango e peixe com alta palatabilidade',
    ],
  },
  {
    id: 'caminha-pet',
    category: 'Conforto • Cães e Gatos',
    title: 'Caminha pet',
    summary: 'Conforto para os momentos de descanso.',
    price: 'R$ 79,90',
    image: caminhaImage,
    alt: 'Caminha pet macia e confortável em tons naturais',
    description:
      'Caminha aconchegante com enchimento macio, bordas elevadas para apoio da cabeça e tecido respirável fácil de higienizar no dia a dia.',
    specs: [
      'Indicação: Cães pequenos/médios e gatos',
      'Dimensões: 60 cm × 50 cm (formato anatômico)',
      'Diferencial: Base impermeável e capa lavável',
    ],
  },
  {
    id: 'brinquedo-interativo',
    category: 'Diversão • Cães e Gatos',
    title: 'Brinquedo interativo',
    summary: 'Diversão e estímulo para seu pet.',
    price: 'R$ 24,90',
    image: brinquedoImage,
    alt: 'Brinquedo interativo para cães e gatos em corda e borracha',
    description:
      'Conjunto com bola interativa porta-petiscos e corda de algodão resistente para estimular o raciocínio, aliviar o estresse e gastar energia com segurança.',
    specs: [
      'Indicação: Filhotes e adultos ativos',
      'Material: Borracha atóxica e corda de algodão natural',
      'Benefício: Auxilia na limpeza suave dos dentes',
    ],
    balanceSummary: true,
  },
  {
    id: 'kit-higiene',
    category: 'Higiene • Cães e Gatos',
    title: 'Kit de higiene',
    summary: 'Cuidados essenciais para a rotina.',
    price: 'R$ 39,90',
    image: higieneImage,
    alt: 'Kit de higiene pet com shampoo suave, escova e toalha',
    description:
      'Tudo o que você precisa para manter o banho e a escovação em casa: shampoo neutro suave, escova macia desembaraçante e toalha absorvente.',
    specs: [
      'Indicação: Uso frequente em cães e gatos',
      'Conteúdo: 1 shampoo 500 ml, 1 escova e 1 toalha',
      'Diferencial: Fórmula suave sem ardência nos olhos',
    ],
  },
]
