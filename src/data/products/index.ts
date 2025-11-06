// data/products/index.ts - Versão com suporte a i18n
import type { ProductData, ProductI18nData } from '../../types/product';
import type { SupportedLanguage } from '../../utils/i18n';
import { fa150ProductI18n } from './fa-150';
import { fa400ProductI18n } from './fa-400';
import { fa600ProductI18n } from './fa-600';
import { evolutionProductI18n } from './cubetadeira-evolution';
import { bladeProductI18n } from './laminas';

// Produtos com dados de i18n
const productsI18n: Record<string, ProductI18nData> = {
  'fa-150': fa150ProductI18n,
  'fa-400': fa400ProductI18n,
  'fa-600': fa600ProductI18n,
  'cubetadeira-evolution': evolutionProductI18n,
  'laminas': bladeProductI18n,
};

// Função para obter produtos no idioma específico
export const getProducts = (lang: SupportedLanguage = 'pt'): Record<string, ProductData> => {
  const products: Record<string, ProductData> = {};
  
  for (const [key, productI18n] of Object.entries(productsI18n)) {
    products[key] = productI18n[lang];
  }
  
  return products;
};

// Funções utilitárias atualizadas
export const getProduct = (slug: string, lang: SupportedLanguage = 'pt'): ProductData | undefined => {
  const products = getProducts(lang);
  return products[slug];
};

export const getAllProducts = (lang: SupportedLanguage = 'pt'): ProductData[] => {
  const products = getProducts(lang);
  return Object.values(products);
};

export const getProductsByCategory = (category: string, lang: SupportedLanguage = 'pt'): ProductData[] => {
  return getAllProducts(lang).filter(product => product.category === category);
};

export const getFeaturedProductsI18n = (slugs: string[]): ProductI18nData[] => {
  return slugs
    .map(slug => productsI18n[slug]) // Acessa o objeto i18n diretamente
    .filter((product): product is ProductI18nData => product !== undefined);
};

// Mantém compatibilidade com código existente (português)
export const products = getProducts('pt');