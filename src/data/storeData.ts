export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  itemCount: string;
  badge: string;
}

export interface Product {
  id: string;
  title: string;
  category: string;
  categoryId: string;
  description: string;
  features: string[];
  image: string;
  highlight?: boolean;
}

export const CATEGORIES: Category[] = [
  {
    id: 'papelaria',
    name: 'Papelaria',
    slug: 'papelaria',
    description: 'Canetas coloridas, marca-textos pastéis, papéis criativos, blocos de notas e artigos finos.',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=1000',
    itemCount: 'Mais de 450 itens',
    badge: 'Criatividade'
  },
  {
    id: 'material-escolar',
    name: 'Material escolar',
    slug: 'material-escolar',
    description: 'Kits completos, lápis de cor vibrantes, tintas, massinhas, colas e tesouras escolares.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=1000',
    itemCount: 'Listas completas',
    badge: 'Volta às Aulas'
  },
  {
    id: 'cadernos-escrita',
    name: 'Cadernos e escrita',
    slug: 'cadernos-escrita',
    description: 'Cadernos universitários espiralados, fichários elegantes, agendas e canetas de alta precisão.',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=1000',
    itemCount: 'Diversas marcas',
    badge: 'Organização'
  },
  {
    id: 'mochilas-acessorios',
    name: 'Mochilas e acessórios',
    slug: 'mochilas-acessorios',
    description: 'Mochilas escolares ergonômicas, estojos box com divisórias, lancheiras e necessaires.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=1000',
    itemCount: 'Modelos exclusivos',
    badge: 'Estilo & Conforto'
  },
  {
    id: 'brinquedos',
    name: 'Brinquedos',
    slug: 'brinquedos',
    description: 'Jogos educativos, brinquedos pedagógicos, quebra-cabeças e diversão para todas as idades.',
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&q=80&w=1000',
    itemCount: 'Lazer e Aprendizado',
    badge: 'Diversão'
  },
  {
    id: 'artigos-bazar',
    name: 'Artigos de bazar',
    slug: 'artigos-bazar',
    description: 'Utilidades para o lar, presentes especiais, artigos de festa e miudezas em geral.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1000',
    itemCount: 'Variedade diária',
    badge: 'Utilidades'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    title: 'Caderno Universitário Capa Dura 10 Matérias',
    category: 'Cadernos e escrita',
    categoryId: 'cadernos-escrita',
    description: 'Caderno com espiral resistente, folhas pautadas de alta gramagem e capas exclusivas com estampas modernas.',
    features: ['200 folhas', 'Capa dura laminada', 'Bolsa portfólio interna', 'Adesivos inclusos'],
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&q=80&w=1000',
    highlight: true
  },
  {
    id: 'prod-2',
    title: 'Kit Canetas em Gel Coloridas & Marca-Texto Pastel',
    category: 'Papelaria',
    categoryId: 'papelaria',
    description: 'Conjunto completo com escrita ultra macia e cores em tons pastel que encantam em qualquer anotação.',
    features: ['Ponta 0.5mm e 1.0mm', 'Tinta de secagem rápida', 'Cores tons pastel', 'Design ergonômico'],
    image: 'https://images.unsplash.com/photo-1585336261022-6fc2e7960a4f?auto=format&fit=crop&q=80&w=1000',
    highlight: true
  },
  {
    id: 'prod-3',
    title: 'Mochila Escolar Impermeável com Compartimento para Notebook',
    category: 'Mochilas e acessórios',
    categoryId: 'mochilas-acessorios',
    description: 'Mochila espaçosa com múltiplos bolsos organizadores, alças acolchoadas anti-suor e tecido resistente a água.',
    features: ['Compartimento 15.6"', 'Porta USB integrado', 'Costado acolchoado', 'Zíperes reforçados'],
    image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=1000',
    highlight: true
  },
  {
    id: 'prod-4',
    title: 'Estojo Box Organizador com Divisórias',
    category: 'Mochilas e acessórios',
    categoryId: 'mochilas-acessorios',
    description: 'Estojo de grande capacidade com elásticos internos para dezenas de lápis, canetas e acessórios.',
    features: ['Grande capacidade', 'Elásticos porta-lápis', 'Estrutura rígida protetora', 'Fácil limpeza'],
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=1000',
    highlight: false
  },
  {
    id: 'prod-5',
    title: 'Kit Material Escolar Completo Fundamental & Médio',
    category: 'Material escolar',
    categoryId: 'material-escolar',
    description: 'Separamos os melhores itens exigidos pelas escolas de Mogi das Cruzes em um kit prático e de excelente qualidade.',
    features: ['Lápis, borrachas e apontador', 'Cola bastão e tesoura sem ponta', 'Giz de cera e massinha', 'Cadernos e sulfite'],
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=1000',
    highlight: true
  },
  {
    id: 'prod-6',
    title: 'Jogo Educativo de Tabuleiro & Raciocínio Lógico',
    category: 'Brinquedos',
    categoryId: 'brinquedos',
    description: 'Brinquedos educativos que estimulam o aprendizado, a concentração e a socialização das crianças.',
    features: ['Certificado pelo INMETRO', 'Material atóxico', 'Ideal para todas as idades', 'Estimula o raciocínio'],
    image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=1000',
    highlight: true
  },
  {
    id: 'prod-7',
    title: 'Bloco de Notas Adesivas Post-it & Planner Diário',
    category: 'Papelaria',
    categoryId: 'papelaria',
    description: 'Mantenha sua rotina produtiva com blocos adesivos coloridos e planners práticos para mesa e bolsa.',
    features: ['Alta fixação', 'Papel ecológico', 'Várias cores e formatos', 'Fácil remoção'],
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=1000',
    highlight: false
  },
  {
    id: 'prod-8',
    title: 'Artigos de Bazar e Utilidades Práticas para o Lar',
    category: 'Artigos de bazar',
    categoryId: 'artigos-bazar',
    description: 'Itens utilitários selecionados para facilitar o seu dia a dia com excelente custo-benefício.',
    features: ['Variedade em utilidades', 'Ótima durabilidade', 'Novidades semanais', 'Preço justo'],
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1000',
    highlight: false
  }
];

export const STORE_INFO = {
  name: 'Bazar e Papelaria Maricá',
  address: 'Rua Pedro Álvares Cabral, 46 — Jardim Marica, Mogi das Cruzes — SP, CEP 08775-390',
  phone: '(11) 94844-5728',
  whatsappUrl: 'https://wa.me/5511948445728',
  instagramHandle: '@bazarepapelaria_marica',
  instagramUrl: 'https://www.instagram.com/bazarepapelaria_marica/',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rua+Pedro+Alvares+Cabral+46+Jardim+Marica+Mogi+das+Cruzes+SP',
  hours: [
    { days: 'Segunda a Sexta', time: '08:00 às 18:30' },
    { days: 'Sábado', time: '08:00 às 15:00' },
    { days: 'Domingo', time: 'Fechado' }
  ]
};
