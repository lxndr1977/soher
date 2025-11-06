// navbar.config.ts
// Configurações globais da navbar com suporte a i18n

export interface MenuItem {
  label: string;
  href: string;
  submenu?: MenuItem[];
}

export interface NavbarConfig {
  logo: {
    src: string;
    alt: string;
    href: string;
  };
  menuItems: MenuItem[];
  ctaButton: {
    text: string;
    href: string;
  };
  scrollThreshold: number;
}

// Configuração em português (padrão)
export const navbarConfigPt: NavbarConfig = {
  logo: {
    src: `${import.meta.env.BASE_URL}logo-soher-maquinas.svg?v=2`,
    alt: "Logo",
    href: `${import.meta.env.BASE_URL}`,
  },
  menuItems: [
    {
      label: "Produtos",
      href: "/produtos",
      submenu: [
        {
          label: "Fatiadora FA-150",
          href: `${import.meta.env.BASE_URL}produtos/fa-150`
        },
        {
          label: "Fatiadora FA-400", 
          href: `${import.meta.env.BASE_URL}produtos/fa-400`
        },
        {
          label: "Fatiadora FA-600",
          href: `${import.meta.env.BASE_URL}produtos/fa-600`
        },
        {
          label: "Cubetadeira Evolution Multiuso",
          href: `${import.meta.env.BASE_URL}produtos/cubetadeira-evolution`
        },
        {
          label: "Lâminas",
          href: `${import.meta.env.BASE_URL}produtos/laminas`
        },
      ]
    },
    {
      label: "Serviços",
      href: `${import.meta.env.BASE_URL}servicos`
    },
    {
      label: "Sobre",
      href: `${import.meta.env.BASE_URL}sobre`
    },
  ],
  ctaButton: {
    text: "Fale conosco",
    href: "https://wa.me/5551999833922?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20os%20produtos%20da%20Soher%20M%C3%A1quinas."
  },
  scrollThreshold: 100
};

// Configuração em espanhol
export const navbarConfigEs: NavbarConfig = {
  logo: {
    src: `${import.meta.env.BASE_URL}logo-soher-maquinas.svg?v=2`,
    alt: "Logo",
    href: `${import.meta.env.BASE_URL}es/`,
  },
  menuItems: [
    {
      label: "Productos",
      href: "/es/productos",
      submenu: [
        {
          label: "Cortadora FA-150",
          href: `${import.meta.env.BASE_URL}es/productos/fa-150`
        },
        {
          label: "Cortadora FA-400", 
          href: `${import.meta.env.BASE_URL}es/productos/fa-400`
        },
        {
          label: "Cortadora FA-600",
          href: `${import.meta.env.BASE_URL}es/productos/fa-600`
        },
        {
          label: "Cubeteadora Evolution Multiuso",
          href: `${import.meta.env.BASE_URL}es/productos/cubeteadora-evolution`
        },
        {
          label: "Cuchillas",
          href: `${import.meta.env.BASE_URL}es/productos/cuchillas`
        },
      ]
    },
    {
      label: "Servicios",
      href: `${import.meta.env.BASE_URL}es/servicios`
    },
    {
      label: "Acerca de",
      href: `${import.meta.env.BASE_URL}es/acerca-de`
    },
  ],
  ctaButton: {
    text: "Contáctanos",
    href: "https://wa.me/5551999833922?text=¡Hola!%20Me%20gustaría%20obtener%20información%20sobre%20los%20productos%20de%20Soher%20Máquinas."
  },
  scrollThreshold: 100
};

// Função para obter a configuração baseada no idioma
export function getNavbarConfig(lang: 'pt' | 'es' = 'pt'): NavbarConfig {
  switch (lang) {
    case 'es':
      return navbarConfigEs;
    case 'pt':
    default:
      return navbarConfigPt;
  }
}