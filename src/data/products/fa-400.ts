// data/products/fa-400.ts - Versão com suporte a i18n
import type { ProductI18nData, TechnicalSpec } from '../../types/product';
import fa400Image from '../../assets/images/fa-400-v2.png';

// Especificações técnicas em português
const fa400TechnicalSpecsPt: TechnicalSpec[] = [
  {
    title: "CARACTERÍSTICAS ESTRUTURAIS DA MÁQUINA",
    specifications: [
      { label: "Dimensões (C x L x A) mm", value: "2650 x 870 x 1800" },
      { label: "Material Construtivo", value: "Aço inox AISI 304 / Alumínio" },
      { label: "Peso da Máquina (kg)", value: "280" },
      { label: "Tensão de operação (V)", value: "220 V – Aterramento Individual Obrigatório" },
      { label: "Consumo (kW/h)", value: "2" },
      { label: "Motores (CV)", value: "4 (1/5 CV - 3/4 CV - 1/4 CV - 0,1 CV) Trifásico" },
      { label: "Frequência (Hz)", value: "60" },
      { label: "Sistema de Segurança", value: "As zonas de perigo da máquina possuem sistema de segurança, caracterizados por proteções, fixas, móveis e sensores de segurança interligados, garantindo a proteção à saúde e à integridade física dos operadores conforme os requisitos pertinentes na NR12 por laudo técnico e NBR 14009/1997." },
      { label: "Sistema de Comando", value: "Controle dos parâmetros de fatiamento por CLP programável com tela touch screen." },
      { label: "Sistema de Afiação", value: "Dispositivo integrado a máquina para afiação em operação específica, com bloqueio das demais funções operacionais e com barreiras físicas e eletrônicas das partes móveis do equipamento." },
      { label: "Sistema de Ancoragem", value: "Fixação através de vibra stop para estabilização durante o funcionamento." },
      { label: "Sistema de Movimentação", value: "Através de rodízios fixados na estrutura de sustentação, ajustáveis conforme a necessidade de movimentação." },
      { label: "Diâmetro da Lâmina", value: "370 mm" },
      { label: "Material da Lâmina", value: "Aço especial com tratamento térmico, atóxico e antiferruginoso e/ou revestimento da superfície com polímero antiaderente." },
      { label: "Esteira de Saída", value: "330 mm x 1.000 mm" }
    ]
  },
  {
    title: "CARACTERÍSTICAS PRODUTIVAS",
    specifications: [
      { label: "Velocidade", value: "Até 400 cortes por minuto" },
      { label: "Produtividade Média", value: "500 Kg/h" },
      { label: "Dimensões máximas do produto a ser fatiado", value: "Altura 200 mm X Largura 220 mm" },
      { label: "Disposição de Fatiamento", value: "Empilhado, Escamado Contínuo, Escamado Separado" },
      { label: "Espessura Fatias Mínima", value: "0,5 mm" },
      { label: "Espessura Fatias Máxima", value: "6,0 mm" },
      { label: "Tipos de Produtos Embutidos", value: "Bovino / Ave / Suíno" },
      { label: "Tipos de Produtos Queijos", value: "Mussarela / Prato Lanche / Outros sob consulta" },
      { label: "Formato de Alimentação", value: "Inclinado – Perpendicular a lâmina" }
    ]
  }
];

// Especificações técnicas em espanhol
const fa400TechnicalSpecsEs: TechnicalSpec[] = [
  {
    title: "CARACTERÍSTICAS ESTRUCTURALES DE LA MÁQUINA",
    specifications: [
      { label: "Dimensiones (L x A x H) mm", value: "2650 x 870 x 1800" },
      { label: "Material Constructivo", value: "Acero inox AISI 304 / Aluminio" },
      { label: "Peso de la Máquina (kg)", value: "280" },
      { label: "Tensión de operación (V)", value: "220 V – Conexión a Tierra Individual Obligatoria" },
      { label: "Consumo (kW/h)", value: "2" },
      { label: "Motores (CV)", value: "4 (1/5 CV - 3/4 CV - 1/4 CV - 0,1 CV) Trifásico" },
      { label: "Frecuencia (Hz)", value: "60" },
      { label: "Sistema de Seguridad", value: "Las zonas de peligro de la máquina poseen sistema de seguridad, caracterizados por protecciones, fijas, móviles y sensores de seguridad interconectados, garantizando la protección a la salud e integridad física de los operadores conforme los requisitos pertinentes en la NR12 por dictamen técnico y NBR 14009/1997." },
      { label: "Sistema de Comando", value: "Control de los parámetros de laminado por PLC programable con pantalla touch screen." },
      { label: "Sistema de Afilado", value: "Dispositivo integrado a la máquina para afilado en operación específica, con bloqueo de las demás funciones operacionales y con barreras físicas y electrónicas de las partes móviles del equipo." },
      { label: "Sistema de Anclaje", value: "Fijación a través de vibra stop para estabilización durante el funcionamiento." },
      { label: "Sistema de Movimiento", value: "A través de ruedas fijadas en la estructura de sustentación, ajustables conforme la necesidad de movimiento." },
      { label: "Diámetro de la Cuchilla", value: "370 mm" },
      { label: "Material de la Cuchilla", value: "Acero especial con tratamiento térmico, atóxico y antioxidante y/o revestimiento de la superficie con polímero antiadherente." },
      { label: "Cinta de Salida", value: "330 mm x 1.000 mm" }
    ]
  },
  {
    title: "CARACTERÍSTICAS PRODUCTIVAS",
    specifications: [
      { label: "Velocidad", value: "Hasta 400 cortes por minuto" },
      { label: "Productividad Media", value: "500 Kg/h" },
      { label: "Dimensiones máximas del producto a ser laminado", value: "Altura 200 mm X Anchura 220 mm" },
      { label: "Disposición de Laminado", value: "Apilado, Escamado Continuo, Escamado Separado" },
      { label: "Espesor Láminas Mínima", value: "0,5 mm" },
      { label: "Espesor Láminas Máxima", value: "6,0 mm" },
      { label: "Tipos de Productos Embutidos", value: "Bovino / Ave / Porcino" },
      { label: "Tipos de Productos Quesos", value: "Mozzarella / Plato Sandwich / Otros bajo consulta" },
      { label: "Formato de Alimentación", value: "Inclinado – Perpendicular a la cuchilla" }
    ]
  }
];

// Dados do produto em ambos idiomas
export const fa400ProductI18n: ProductI18nData = {
  pt: {
    id: 'fa-400',
    name: 'Fatiadora FA-400',
    slug: 'fa-400',
    image: fa400Image,
    imageAlt: 'Fatiadora FA-400 - Fatiador industrial de alimentos',
    description: [
      'A Fatiadora Industrial de Frios e Queijos FA-400 é projetada para alta produtividade, atendendo às demandas de indústrias e empresas que necessitam de cortes precisos em grande escala. Com capacidade de até 400 fatias por minuto e até 400 kg/h, garante eficiência e consistência na produção.'
    ],
    homeTitle: 'Fatiadora FA-400',
    homeDescription: 'Fatiadora de Alta Performance FA-400',
    homeFeatures: [
     'Dimensões 2.650 x 870 x 1800 mm (C × L × A)',
     'Produtividade de até 400 kg/h',
     'Produtos de 700 mm de comprimento (e até 1000 mm sob consulta)',
     'Até 400 fatias por minuto',
     'Fatia duas peças simultaneamente',
    ],
    videoId: 'eZpSZPaZb9g',
    videoSectionTitle: 'Veja a FA-400 em ação e descubra como otimizar a sua produção',
    videoTitle: 'FA-400 em ação',
    technicalTitle: 'Ficha Técnica',
    ctaText: 'Solicite um orçamento',
    ctaUrl: 'https://wa.me/5551999833922?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20a%20fatiadora%20FA-400.',
    specs: fa400TechnicalSpecsPt,
    features: {
      title: 'Robustez e produtividade em alta escala',
      content: [
        'Com sua robusta estrutura em aço inox AISI 304 e alumínio, a FA-400 alia durabilidade, higiene e segurança, em conformidade com as normas NR-12 e NBR 14009/1997. Ideal para frios, queijos, embutidos e defumados, oferecendo múltiplas opções de corte e empilhamento.',
        'A FA-400 foi desenvolvida para empresas que buscam máxima performance, unindo tecnologia e robustez em um equipamento seguro e eficiente.',
        'Equipada com lâmina de 370 mm em aço especial, serrilhada e com revestimento antiaderente, garante cortes uniformes e de qualidade para diferentes tipos de produtos.'
      ]
    },
    category: 'fatiadores',
    tags: ['industrial', 'alta-capacidade', 'aço-inox', 'automática', 'clp']
  },
  es: {
    id: 'fa-400',
    name: 'Cortadora FA-400',
    slug: 'fa-400',
    image: fa400Image,
    imageAlt: 'Cortadora FA-400 - Cortadora industrial de alimentos',
    description: [
      'La Cortadora Industrial de Fiambres y Quesos FA-400 está diseñada para alta productividad, atendiendo las demandas de industrias y empresas que necesitan cortes precisos a gran escala. Con capacidad de hasta 400 rebanadas por minuto y hasta 400 kg/h, garantiza eficiencia y consistencia en la producción.'
    ],
    homeTitle: 'Cortadora FA-400',
    homeDescription: 'Cortadora de Alto Rendimiento FA-400',
    homeFeatures: [
     'Dimensiones 2.650 x 870 x 1800 mm (L × A × Al )',
     'Productividad de hasta 400 kg/h',
     'Productos de 700 mm de longitud (y hasta 1000 mm bajo consulta)',
     'Hasta 400 rebanadas por minuto',
     'Corta dos piezas simultáneamente',
    ],
    videoId: '_5JlXitRy8g',
    videoSectionTitle: 'Vea la FA-400 en acción y descubra cómo optimizar su producción',
    videoTitle: 'FA-400 en acción',
    technicalTitle: 'Ficha Técnica',
    ctaText: 'Solicite un presupuesto',
    ctaUrl: 'https://wa.me/5551999833922?text=¡Hola!%20Me%20gustaría%20obtener%20información%20sobre%20la%20cortadora%20FA-400.',
    specs: fa400TechnicalSpecsEs,
    features: {
      title: 'Robustez y productividad a gran escala',
      content: [
        'Con su robusta estructura en acero inoxidable AISI 304 y aluminio, la FA-400 combina durabilidad, higiene y seguridad, en conformidad con las normativas NR-12 y NBR 14009/1997. Ideal para fiambres, quesos, embutidos y ahumados, ofreciendo múltiples opciones de corte y apilado.',
        'La FA-400 fue desarrollada para empresas que buscan máximo rendimiento, uniendo tecnología y robustez en un equipo seguro y eficiente.',
        'Equipada con una cuchilla de 370 mm en acero especial, dentada y con revestimiento antiadherente, garantiza cortes uniformes y de calidad para diferentes tipos de productos.'
      ]
    },
    category: 'cortadoras',
    tags: ['industrial', 'alta-capacidad', 'acero-inox', 'automatica', 'plc']
  }
};
