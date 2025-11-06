// footer.config.ts
// Configurações globais do footer com suporte a i18n

export interface FooterConfig {
  cta: {
    title: string;
    description: string;
    button: {
      text: string;
      href: string;
    };
  };
  logo: {
    src: string;
    alt: string;
    href: string;
  };
  socialMedia: {
    title: string;
    links: {
      name: string;
      href: string;
    }[];
  };
  location: {
    title: string;
    address: {
      street: string;
      district: string;
      city: string;
      state: string;
      zipCode: string;
    };
    mapLink: {
      text: string;
      href: string;
    };
  };
  contact: {
    title: string;
    phone: {
      number: string;
      href: string;
    };
    whatsapp: {
      number: string;
      href: string;
    };
    email: {
      address: string;
      href: string;
    };
    businessHours: string;
  };
  legal: {
    companyName: string;
    cnpj: string;
    copyright: string;
    privacyPolicy: {
      text: string;
      href: string;
    };
  };
}

// Configuração em português (padrão)
export const footerConfigPt: FooterConfig = {
  cta: {
    title: "Pronto para elevar o nível da sua produção?",
    description: "Fale agora com nossos especialistas e saiba como nossos produtos e serviços podem agilizar seus processos de produção e transformar o seu negócio.",
    button: {
      text: "Falar com um vendedor",
      href: "https://wa.me/5551999833922?text=Ol%C3%A1!%20Gostaria%20de%20falar%20com%20um%20vendedor."
    }
  },
  logo: {
    src: `${import.meta.env.BASE_URL}logo-soher-maquinas-claro.svg?v=2`,
    alt: "Logo Soher Máquinas",
    href: "/"
  },
  socialMedia: {
    title: "Siga nas redes",
    links: [
      {
        name: "Instagram",
        href: "https://www.instagram.com/soher.br/"
      },
      {
        name: "Facebook",
        href: "https://www.facebook.com/sohermaquinas/?locale=pt_BR"
      }
    ]
  },
  location: {
    title: "Onde estamos",
    address: {
      street: "Rua Francisco Pinto da Fontoura, 474",
      district: "Sarandi",
      city: "Porto Alegre",
      state: "RS",
      zipCode: "CEP 91.110-310"
    },
    mapLink: {
      text: "Ver no mapa",
      href: "https://maps.app.goo.gl/SqchWt7E5Jb65PN8A"
    }
  },
  contact: {
    title: "Atendimento",
    phone: {
      number: "(51) 3365-6285",
      href: "tel:5133656285"
    },
    whatsapp: {
      number: "(51) 99983-3922",
      href: "https://wa.me/5551999833922?text=Ol%C3%A1!%20Gostaria%20de%20falar%20com%20um%20vendedor."
    },
    email: {
      address: "vendas@sohermaquinas.com.br",
      href: "mailto:vendas@sohermaquinas.com.br"
    },
    businessHours: "Seg. a Sex, das 7h30 às 17h30"
  },
  legal: {
    companyName: "Soher Indústria de Maquinas Ltda.",
    cnpj: "CNPJ 97.412.654/0001-64",
    copyright: "Todos os direitos reservados.",
    privacyPolicy: {
      text: "Política de Privacidade",
      href: "/politica-de-privacidade"
    }
  }
};

// Configuração em espanhol
export const footerConfigEs: FooterConfig = {
  cta: {
    title: "¿Listo para elevar el nivel de su producción?",
    description: "Hable ahora con nuestros especialistas y descubra cómo nuestros productos y servicios pueden agilizar sus procesos de producción y transformar su negocio.",
    button: {
      text: "Hablar con un vendedor",
      href: "https://wa.me/5551999833922?text=¡Hola!%20Me%20gustaría%20hablar%20con%20un%20vendedor."
    }
  },
  logo: {
    src: `${import.meta.env.BASE_URL}logo-soher-maquinas-claro.svg?v=2`,
    alt: "Logo Soher Máquinas",
    href: "/es/"
  },
  socialMedia: {
    title: "Síguenos en redes",
    links: [
      {
        name: "Instagram",
        href: "https://www.instagram.com/soher.br/"
      },
      {
        name: "Facebook",
        href: "https://www.facebook.com/sohermaquinas/?locale=pt_BR"
      }
    ]
  },
  location: {
    title: "Dónde estamos",
    address: {
      street: "Rua Francisco Pinto da Fontoura, 474",
      district: "Sarandi",
      city: "Porto Alegre",
      state: "RS",
      zipCode: "CEP 91.110-310"
    },
    mapLink: {
      text: "Ver en el mapa",
      href: "https://maps.app.goo.gl/SqchWt7E5Jb65PN8A"
    }
  },
  contact: {
    title: "Servicio al cliente",
    phone: {
      number: "+55 (51) 3365-6285",
      href: "tel:555133656285"
    },
    whatsapp: {
      number: "+55 (51) 99983-3922",
      href: "https://wa.me/5551999833922?text=¡Hola!%20Me%20gustaría%20hablar%20con%20un%20vendedor."
    },
    email: {
      address: "vendas@sohermaquinas.com.br",
      href: "mailto:vendas@sohermaquinas.com.br"
    },
    businessHours: "Lun. a Vie., de 7h30 a 17h30"
  },
  legal: {
    companyName: "Soher Indústria de Maquinas Ltda.",
    cnpj: "CNPJ 97.412.654/0001-64",
    copyright: "Todos los derechos reservados.",
    privacyPolicy: {
      text: "Política de Privacidad",
      href: "/es/politica-de-privacidad"
    }
  }
};

// Função para obter a configuração baseada no idioma
export function getFooterConfig(lang: 'pt' | 'es' = 'pt'): FooterConfig {
  switch (lang) {
    case 'es':
      return footerConfigEs;
    case 'pt':
    default:
      return footerConfigPt;
  }
}