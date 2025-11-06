import type { ProductData } from '../types/product';
import { getProduct } from '../data/products';

// Lista de produtos em destaque (você pode configurar quais produtos mostrar)
export const FEATURED_PRODUCT_SLUGS = [
//   'fa-150',
//   'fa-400', 
//   'fa-600',
//   'cubetadeira-evolution'
];

export const getFeaturedProducts = (slugs: string[] = FEATURED_PRODUCT_SLUGS): ProductData[] => {
  return slugs
    .map(slug => getProduct(slug))
    .filter((product): product is ProductData => product !== undefined);
};

// Função para pegar apenas alguns produtos em destaque
export const getFeaturedProductsLimit = (limit: number): ProductData[] => {
  return getFeaturedProducts().slice(0, limit);
};