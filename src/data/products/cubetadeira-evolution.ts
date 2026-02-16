// data/products/cubetadeira-evolution.ts - Versão com suporte a i18n
import type { ProductI18nData, TechnicalSpec } from '../../types/product';
import evolutionImage from '../../assets/images/cubetadeira-evolution-v2.png';

// Especificações técnicas em português
const evolutionTechnicalSpecsPt: TechnicalSpec[] = [
  {
    title: "Especificações Gerais",
    specifications: [
      { label: "Modelo", value: "Evolution Multiuso" },
      { label: "Dimensões (C x L x A)", value: "2000 x 1270 x 1200 mm" },
      { label: "Peso", value: "350 kg" },
      { label: "Tensão", value: "220 V, monofásico" },
      { label: "Compartimento de carga (C x L x A)", value: "120 x 120 x 550 mm" },
      { label: "Cortes por minuto", value: "De 50 a 160" },
      { label: "Produção", value: "Até 1.000 kg/h" }
    ]
  },
];

// Especificações técnicas em espanhol
const evolutionTechnicalSpecsEs: TechnicalSpec[] = [
  {
    title: "Especificaciones Generales",
    specifications: [
      { label: "Modelo", value: "Evolution Multiuso" },
      { label: "Dimensiones (L x A x Al)", value: "2000 x 1270 x 1200 mm" },
      { label: "Peso", value: "350 kg" },
      { label: "Tensión", value: "220 V, monofásico" },
      { label: "Compartimento de carga (L x A x Al)", value: "120 x 120 x 550 mm" },
      { label: "Cortes por minuto", value: "De 50 a 160" },
      { label: "Producción", value: "Hasta 1.000 kg/h" }
    ]
  },
];

// Dados do produto em ambos idiomas
export const evolutionProductI18n: ProductI18nData = {
  pt: {
    id: 'cubetadeira-evolution',
    name: 'Cubetadeira Evolution',
    slug: 'cubetadeira-evolution',
    image: evolutionImage,
    imageAlt: 'Cubetadeira Evolution - Máquina industrial para fatiar alimentos',
    description: [
     'A Cubetadeira Evolution é a solução definitiva para otimizar a produção e padronizar cortes em sua indústria alimentícia. Este equipamento multifuncional atua como Cubetadeira, Bifeteira e Fatiadora de Carnes, Frios, Queijos, Embutidos, Defumados, Peixes e Legumes, oferecendo versatilidade incomparável para o seu negócio.',
    ],
    homeTitle: 'Cubetadeira Evolution',
    homeDescription: 'Equipamento Multifuncional Evolution',
    homeFeatures: [
      'Dimensões 2000 x 1270 x 1200 mm (C × L × A)',
      'Compartimento de Carga 120 x 120 x 550 mm (C × L × A)',
      'Produção de até 1.000 kg/h',
      'De 50 a 160 cortes por minuto',
    ],
    videoId: 'ssJ9rHEWmEo',
    videoSectionTitle: 'Veja a Cubetadeira Evolution em ação e descubra como otimizar a sua produção',
    videoTitle: 'Cubetadeira Evolution',
    technicalTitle: 'Ficha Técnica',
    ctaText: 'Solicite um orçamento',
    ctaUrl: 'https://wa.me/5551999833922?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20a%20Cubetadeira%20Evolution.',
    specs: evolutionTechnicalSpecsPt,
    features: {
      title: 'Produtividade, qualidade e padronização de corte milimétrico',
      content: [
        'Com a Soher Evolution, você transforma seus produtos em cubos, tiras, iscas, bifes e fatias com alta produtividade, qualidade superior e padronização de corte milimétrico. Seu sistema eletromecânico proporciona o melhor custo-benefício do mercado, combinando eficiência operacional com investimento inteligente. Além disso, a segurança é prioridade: o equipamento atende ao nível máximo de segurança de acordo com as normas regulamentares (NR-12 ), assegurando a proteção dos operadores.',
        'Construída integralmente em aço inoxidável AISI 304, a Cubetadeira Evolution garante máxima higiene, durabilidade e resistência à corrosão, ideal para ambientes de alta exigência.',
        'A facilidade de uso é um diferencial: a Cubetadeira Evolution permite a troca rápida de ferramentas de corte e é de fácil higienização, minimizando o tempo de inatividade e maximizando a eficiência. Os avanços e velocidades são reguláveis por tela touchscreen, proporcionando controle preciso e intuitivo sobre o processo de fatiamento e cubetagem.'
      ]
    },
    category: 'fatiadores',
    tags: ['industrial', 'alta-capacidade', 'aço-inox', 'automática', 'clp']
  },
  es: {
    id: 'cubeteadora-evolution',
    name: 'Cubeteadora Evolution',
    slug: 'cubeteadora-evolution',
    image: evolutionImage,
    imageAlt: 'Cubeteadora Evolution - Máquina industrial para cortar alimentos',
    description: [
     'La Cubeteadora Evolution es la solución definitiva para optimizar la producción y estandarizar cortes en su industria alimentaria. Este equipo multifuncional actúa como Cubeteadora, Fileteadora y Cortadora de Carnes, Fiambres, Quesos, Embutidos, Ahumados, Pescados y Verduras, ofreciendo una versatilidad incomparable para su negocio.',
    ],
    homeTitle: 'Cubeteadora Evolution',
    homeDescription: 'Equipo Multifuncional Evolution',
    homeFeatures: [
      'Dimensiones 2000 x 1270 x 1200 mm (L × A × Al)',
      'Compartimento de Carga 120 x 120 x 550 mm (L × A × Al)',
      'Producción de hasta 1.000 kg/h',
      'De 50 a 160 cortes por minuto',
    ],
    videoId: 'ssJ9rHEWmEo',
    videoSectionTitle: 'Vea la Cubeteadora Evolution en acción y descubra cómo optimizar su producción',
    videoTitle: 'Cubeteadora Evolution',
    technicalTitle: 'Ficha Técnica',
    ctaText: 'Solicite un presupuesto',
    ctaUrl: 'https://wa.me/5551999833922?text=¡Hola!%20Me%20gustaría%20obtener%20información%20sobre%20la%20Cubeteadora%20Evolution.',
    specs: evolutionTechnicalSpecsEs,
    features: {
      title: 'Productividad, calidad y estandarización de corte milimétrico',
      content: [
        'Con la Soher Evolution, usted transforma sus productos en cubos, tiras, trozos, filetes y rebanadas con alta productividad, calidad superior y estandarización de corte milimétrico. Su sistema electromecánico proporciona la mejor relación costo-beneficio del mercado, combinando eficiencia operativa con una inversión inteligente. Además, la seguridad es una prioridad: el equipo cumple con el nivel máximo de seguridad de acuerdo con las normativas reglamentarias (NR-12 ), asegurando la protección de los operadores.',
        'Construida íntegramente en acero inoxidable AISI 304, la Cubeteadora Evolution garantiza máxima higiene, durabilidad y resistencia a la corrosión, ideal para entornos de alta exigencia.',
        'La facilidad de uso es un diferencial: la Cubeteadora Evolution permite el cambio rápido de herramientas de corte y es de fácil higienización, minimizando el tiempo de inactividad y maximizando la eficiencia. Los avances y velocidades son regulables por pantalla táctil, proporcionando un control preciso e intuitivo sobre el proceso de corte y cubicado.'
      ]
    },
    category: 'cortadoras',
    tags: ['industrial', 'alta-capacidad', 'acero-inox', 'automatica', 'plc']
  }
};
