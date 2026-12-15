/** Textos da seção "Produtos", dos cards e do modal de detalhes. */
export const products = {
  label: 'Nossos Produtos',
  title: 'Tudo para o bem-estar do seu pet',
  description:
    'Encontre produtos essenciais para cuidar, alimentar e divertir seu melhor amigo.',
  viewDetails: 'Ver detalhes',
  interest: 'Tenho interesse',
  /** Rótulo de acessibilidade do botão da foto do card. */
  viewDetailsOf: (title: string) => `Ver detalhes de ${title}`,
  /** Mensagem do WhatsApp enviada pelo botão do card. */
  whatsappMessage: (title: string, price: string) =>
    `Olá! Tenho interesse em ${title} (${price}).`,
  modal: {
    closeLabel: 'Fechar detalhes do produto',
    close: 'Fechar',
    interest: 'Tenho interesse',
    /** Mensagem do WhatsApp enviada pelo botão do modal. */
    whatsappMessage: (title: string, price: string) =>
      `Olá! Vi os detalhes de ${title} (${price}) e tenho interesse.`,
  },
  items: {
    'racao-caes': {
      category: 'Alimentação • Cães',
      title: 'Ração para cães',
      summary: 'Nutrição e qualidade para o dia a dia.',
      alt: 'Ração para cães em embalagem e tigela com grãos nutritivos',
      description:
        'Alimento completo e balanceado com proteínas selecionadas, vitaminas e minerais para manter a energia, a digestão saudável e a pelagem bonita do seu cão todos os dias.',
      specs: [
        'Indicação: Cães adultos de todos os portes',
        'Embalagem: Pacote econômico de 10 kg',
        'Benefício: Sem corantes artificiais e alta digestibilidade',
      ],
    },
    'racao-gatos': {
      category: 'Alimentação • Gatos',
      title: 'Ração para gatos',
      summary: 'Alimentação completa para seu felino.',
      alt: 'Ração para gatos em embalagem e tigela para felinos',
      description:
        'Fórmula pensada para a rotina dos felinos, com taurina, ômega 3 e 6 e controle do pH urinário para apoiar a saúde e a vitalidade do seu gato.',
      specs: [
        'Indicação: Gatos adultos castrados e não castrados',
        'Embalagem: Pacote de 5 kg com fecho prático',
        'Benefício: Sabor frango e peixe com alta palatabilidade',
      ],
    },
    'caminha-pet': {
      category: 'Conforto • Cães e Gatos',
      title: 'Caminha pet',
      summary: 'Conforto para os momentos de descanso.',
      alt: 'Caminha pet macia e confortável em tons naturais',
      description:
        'Caminha aconchegante com enchimento macio, bordas elevadas para apoio da cabeça e tecido respirável fácil de higienizar no dia a dia.',
      specs: [
        'Indicação: Cães pequenos/médios e gatos',
        'Dimensões: 60 cm × 50 cm (formato anatômico)',
        'Diferencial: Base impermeável e capa lavável',
      ],
    },
    'brinquedo-interativo': {
      category: 'Diversão • Cães e Gatos',
      title: 'Brinquedo interativo',
      summary: 'Diversão e estímulo para seu pet.',
      alt: 'Brinquedo interativo para cães e gatos em corda e borracha',
      description:
        'Conjunto com bola interativa porta-petiscos e corda de algodão resistente para estimular o raciocínio, aliviar o estresse e gastar energia com segurança.',
      specs: [
        'Indicação: Filhotes e adultos ativos',
        'Material: Borracha atóxica e corda de algodão natural',
        'Benefício: Auxilia na limpeza suave dos dentes',
      ],
    },
    'kit-higiene': {
      category: 'Higiene • Cães e Gatos',
      title: 'Kit de higiene',
      summary: 'Cuidados essenciais para a rotina.',
      alt: 'Kit de higiene pet com shampoo suave, escova e toalha',
      description:
        'Tudo o que você precisa para manter o banho e a escovação em casa: shampoo neutro suave, escova macia desembaraçante e toalha absorvente.',
      specs: [
        'Indicação: Uso frequente em cães e gatos',
        'Conteúdo: 1 shampoo 500 ml, 1 escova e 1 toalha',
        'Diferencial: Fórmula suave sem ardência nos olhos',
      ],
    },
  },
}
