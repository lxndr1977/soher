// types/product.ts - Atualize sua interface de produto
export interface ProductData {
  id: string;
  name: string;
  slug: string;
  image: ImageMetadata;
  imageAlt: string;
  description: string[];
  homeTitle: string;
  homeDescription: string;
  homeFeatures: string[];
  videoId?: string;
  videoSectionTitle?: string;
  videoTitle?: string;
  technicalTitle: string;
  ctaText: string;
  ctaUrl: string;
  specs: TechnicalSpec[];
  features: {
    title: string;
    content: string[];
  };
  category: string;
  tags: string[];
}

export interface TechnicalSpec {
  title: string;
  specifications: {
    label: string;
    value: string;
  }[];
}

// Novo tipo para configuração de i18n
export interface ProductI18nData {
  pt: ProductData;
  es: ProductData;
}

export interface ProductHomeData {
  name: string;
  image: ImageMetadata;
  imageAlt: string;
  shortDescription: string;
  ctaText: string;
  ctaUrl: string;
}
