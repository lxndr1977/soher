// data/products/laminas.ts - Versão com suporte a i18n
import type { ProductI18nData, TechnicalSpec } from '../../types/product';
import bladeImage from '../../assets/images/laminas.png';

// Especificações técnicas em português (vazio, conforme original)
const bladeTechnicalSpecsPt: TechnicalSpec[] = [];

// Especificações técnicas em espanhol (vazio, conforme original)
const bladeTechnicalSpecsEs: TechnicalSpec[] = [];

// Dados do produto em ambos idiomas
export const bladeProductI18n: ProductI18nData = {
  pt: {
    id: 'laminas',
    name: 'Lâminas',
    slug: 'laminas',
    image: bladeImage,
    imageAlt: 'Lâminas para fatiadoras industriais',
    description: [
      'A Soher Máquinas fabrica lâminas próprias, serrilhadas e teflonadas, desenvolvidas para garantir cortes precisos em queijos e embutidos.',
      'Produzidas com materiais de alta qualidade, nossas lâminas oferecem a maior durabilidade do mercado, reduzindo custos de reposição e aumentando a eficiência da sua produção.'
    ],
    homeTitle: 'Lâminas',
    homeDescription: 'Fabricamos lâminas serrilhadas e teflonadas para cortes precisos.',
    homeFeatures: [],
    videoId: '',
    videoSectionTitle: '',
    videoTitle: '',
    technicalTitle: 'Tipos de Lâminas',
    ctaText: 'Solicite um orçamento',
    ctaUrl: 'https://wa.me/5551999833922?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20as%20l%C3%A2minas%20da%20Soher%20M%C3%A1quinas.',
    specs: bladeTechnicalSpecsPt,
    features: {
      title: 'Precisão no corte',
      content: [
        'Trabalhamos com lâminas serrilhadas e teflonadas de até 460 mm, ideais para cortes firmes e precisos em queijos duros e embutidos. Também oferecemos lâminas de 370 mm, além de opções de fio liso e teflonado, perfeitas para garantir um fatiamento uniforme, reduzindo o desperdício e aumentando a produtividade das suas máquinas fatiadoras.'
      ]
    },
    category: 'acessorios',
    tags: ['laminas', 'teflon', 'serrilhada', 'acessorios']
  },
  es: {
    id: 'laminas',
    name: 'Cuchillas',
    slug: 'cuchillas', // Slug traduzido para melhor SEO em espanhol
    image: bladeImage,
    imageAlt: 'Cuchillas para cortadoras industriales',
    description: [
      'Soher Máquinas fabrica cuchillas propias, dentadas y teflonadas, desarrolladas para garantizar cortes precisos en quesos y embutidos.',
      'Producidas con materiales de alta calidad, nuestras cuchillas ofrecen la mayor durabilidad del mercado, reduciendo costos de reposición y aumentando la eficiencia de su producción.'
    ],
    homeTitle: 'Cuchillas',
    homeDescription: 'Fabricamos cuchillas dentadas y teflonadas para cortes precisos.',
    homeFeatures: [],
    videoId: '',
    videoSectionTitle: '',
    videoTitle: '',
    technicalTitle: 'Tipos de Cuchillas',
    ctaText: 'Solicite un presupuesto',
    ctaUrl: 'https://wa.me/5551999833922?text=¡Hola!%20Me%20gustaría%20obtener%20información%20sobre%20las%20cuchillas%20de%20Soher%20Máquinas.',
    specs: bladeTechnicalSpecsEs,
    features: {
      title: 'Precisión en el corte',
      content: [
        'Trabajamos con cuchillas dentadas y teflonadas de hasta 460 mm, ideales para cortes firmes y precisos en quesos duros y embutidos. También ofrecemos cuchillas de 370 mm, además de opciones de filo liso y teflonado, perfectas para garantizar un corte uniforme, reduciendo el desperdicio y aumentando la productividad de sus máquinas cortadoras.'
      ]
    },
    category: 'accesorios',
    tags: ['cuchillas', 'teflon', 'dentada', 'accesorios']
  }
};
