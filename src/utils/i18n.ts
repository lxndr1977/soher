// src/utils/i18n.ts - Versão com debug para identificar o problema

import type { ProductI18nData } from '../types/product';

export type SupportedLanguage = 'pt' | 'es';

// Você precisa importar todos os seus produtos aqui
import { evolutionProductI18n } from '../data/products/cubetadeira-evolution';
import { bladeProductI18n } from '../data/products/laminas';
import { fa150ProductI18n } from '../data/products/fa-150';
import { fa400ProductI18n } from '../data/products/fa-400';
import { fa600ProductI18n } from '../data/products/fa-600';

// Criar um array com todos os produtos
const allProducts: ProductI18nData[] = [
  evolutionProductI18n,
  bladeProductI18n,
  fa150ProductI18n,
  fa400ProductI18n,
  fa600ProductI18n
];

console.log('🔍 Products loaded:', allProducts.map(p => ({ pt: p.pt.slug, es: p.es.slug })));

/**
 * Mapeamento de slugs entre idiomas
 */
function createSlugMappings() {
  const ptToEs: Record<string, string> = {};
  const esToPt: Record<string, string> = {};
  
  allProducts.forEach(product => {
    const ptSlug = product.pt.slug;
    const esSlug = product.es.slug;
    
    ptToEs[ptSlug] = esSlug;
    esToPt[esSlug] = ptSlug;
    
  });
  
  return { ptToEs, esToPt };
}

const { ptToEs, esToPt } = createSlugMappings();

/**
 * Obtém o idioma atual baseado na URL
 */
export function getCurrentLanguage(url: URL): SupportedLanguage {
  const pathname = url.pathname;
  
  // Verifica se a URL começa com /es/
  if (pathname.startsWith('/es/') || pathname === '/es') {
    return 'es';
  }
  
  return 'pt';
}

/**
 * Obtém o prefixo do idioma para URLs
 */
export function getLanguagePrefix(lang: SupportedLanguage): string {
  return lang === 'es' ? '/es' : '';
}

/**
 * Traduz um slug específico de produto
 */
function translateProductSlug(slug: string, fromLang: SupportedLanguage, toLang: SupportedLanguage): string {
  
  // Se já está no idioma de destino, não precisa traduzir
  if (fromLang === toLang) {
    return slug;
  }
  
  let translatedSlug = slug;
  
  if (fromLang === 'pt' && toLang === 'es') {
    translatedSlug = ptToEs[slug] || slug;
  } else if (fromLang === 'es' && toLang === 'pt') {
    translatedSlug = esToPt[slug] || slug;
  }
  
  return translatedSlug;
}

/**
 * Traduz paths de páginas estáticas
 */
function translateStaticPath(pathname: string, targetLang: SupportedLanguage): string {
  
  if (targetLang === 'es') {
    // Traduzindo PARA espanhol: português -> espanhol
    return pathname
      .replace(/^\/produtos/, '/productos')
      .replace(/^\/sobre/, '/acerca-de')
      .replace(/^\/contato/, '/contacto');
  } else {
    // Traduzindo PARA português: espanhol -> português  
    return pathname
      .replace(/^\/productos/, '/produtos')
      .replace(/^\/acerca-de/, '/sobre')
      .replace(/^\/contacto/, '/contato');
  }
}

/**
 * Traduz paths de produtos dinâmicos
 */
function translateProductPath(pathname: string, currentLang: SupportedLanguage, targetLang: SupportedLanguage): string {
  
  // Remove barra final se existir
  const cleanPathname = pathname.replace(/\/$/, '');
  
  // Regex para capturar diferentes padrões de URL de produto (com e sem barra final)
  const productPatterns = [
    /^\/produtos\/(.+?)(?:\/)?$/, // português: /produtos/slug ou /produtos/slug/
    /^\/productos\/(.+?)(?:\/)?$/, // espanhol: /productos/slug ou /productos/slug/
  ];
  
  for (const pattern of productPatterns) {
    const match = cleanPathname.match(pattern);
    if (match) {
      const slug = match[1];
      
      const translatedSlug = translateProductSlug(slug, currentLang, targetLang);
      
      // Retorna com o path base traduzido
      if (targetLang === 'es') {
        const finalPath = `/productos/${translatedSlug}`;
        return finalPath;
      } else {
        const finalPath = `/produtos/${translatedSlug}`;
        return finalPath;
      }
    }
  }
  
  return pathname;
}

/**
 * Cria uma URL traduzida baseada apenas no pathname (mais seguro para produção)
 */
export function getTranslatedPath(currentPath: string, targetLang: SupportedLanguage): string {
  
  try {
    const currentUrl = new URL(currentPath, 'https://example.com'); // Base temporária
    const currentLang = getCurrentLanguage(currentUrl);
    
    
    // Se já está no idioma de destino, retorna o path atual
    if (currentLang === targetLang) {
      console.log(`✅ Already in target language, returning: "${currentPath}"`);
      return currentPath;
    }
    
    let pathname = currentUrl.pathname;
    
    // Remove o prefixo do idioma atual se for espanhol
    if (currentLang === 'es') {
      pathname = pathname.replace(/^\/es/, '');
    }
    
    // Se pathname ficou vazio, é a homepage
    if (!pathname || pathname === '/') {
      const homePath = `${getLanguagePrefix(targetLang)}/`;
      return homePath;
    }
    
    // Primeiro tenta traduzir como página de produto
    let translatedPathname = translateProductPath(pathname, currentLang, targetLang);
    
    // Se não mudou, tenta traduzir como página estática
    if (translatedPathname === pathname) {
      translatedPathname = translateStaticPath(pathname, targetLang);
    }
    
    // Adiciona o prefixo do idioma se necessário
    if (targetLang === 'es') {
      translatedPathname = '/es' + translatedPathname;
    }
    
    return translatedPathname;
    
  } catch (error) {
    return currentPath;
  }
}

/**
 * Função auxiliar para obter dados do produto baseado no slug e idioma
 */
export function getProductBySlug(slug: string, lang: SupportedLanguage): any {
  return allProducts.find(product => product[lang].slug === slug)?.[lang];
}

/**
 * Função auxiliar para verificar se um slug é de produto
 */
export function isProductSlug(slug: string): boolean {
  return allProducts.some(product => 
    product.pt.slug === slug || product.es.slug === slug
  );
}