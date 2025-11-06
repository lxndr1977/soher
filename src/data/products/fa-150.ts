// data/products/fa-150.ts - Versão com suporte a i18n
import type { ProductI18nData, TechnicalSpec } from '../../types/product';
import fa150Image from '../../assets/images/fa-150-v2.png';

const fa150TechnicalSpecsPt: TechnicalSpec[] = [
  {
    title: "CARACTERÍSTICAS ESTRUTURAIS",
    specifications: [
      { label: "Dimensões (C x L x A) mm", value: "1700 x 780 x 1400" },
      { label: "Altura do compartimento de calha de alimentação do produto", value: "440 mm" },
      { label: "Material Construtivo", value: "Aço inox AISI 304 / Alumínio" },
      { label: "Peso da Máquina (kg)", value: "160" },
      { label: "Tensão de operação (V)", value: "220 V - Aterramento individual obrigatório" },
      { label: "Consumo (kW/h)", value: "1" },
      { label: "Motores (CV)", value: "3 (3/4 CV - 1/3 CV - 1/8 CV) Trifásico" },
      { label: "Frequência (Hz)", value: "60" },
      { label: "Sistema de Segurança", value: "As zonas de perigo da máquina possuem sistema de segurança, caracterizados por proteções, fixas, móveis e sensores de segurança interligados, garantindo a proteção à saúde e à integridade física dos operadores conforme os requisitos pertinentes na NR12 por laudo técnico e NBR 14009/1997." },
      { label: "Sistema de Comando", value: "Controle dos parâmetros de fatiamento por CLP programável com tela touch screen." },
      { label: "Sistema de Afiação", value: "Dispositivo integrado a máquina para afiação em operação específica, com bloqueio das demais funções operacionais e com barreiras físicas e eletrônicas das partes móveis do equipamento." },
      { label: "Sistema de Ancoragem", value: "Fixação através de vibra stop para estabilização durante o funcionamento." },
      { label: "Sistema de Movimentação", value: "Através de rodízios fixados na estrutura de sustentação, ajustáveis conforme a necessidade de movimentação." },
      { label: "Diâmetro da Lâmina", value: "370 mm" },
      { label: "Material da Lâmina", value: "Aço especial com tratamento térmico, atóxico e antiferruginoso e/ou revestimento da superfície com polímero antiaderente." },
      { label: "Esteira Saída", value: "280 mm x 1.000 mm" }
    ]
  },
  {
    title: "CARACTERÍSTICAS PRODUTIVAS",
    specifications: [
      { label: "Velocidade", value: "Até 150 cortes por minuto" },
      { label: "Produtividade Média", value: "150 Kg/hora" },
      { label: "Disposição de Fatiamento", value: "Empilhado, Escamado Contínuo, Escamado Separado" },
      { label: "Espessura Fatias Mínima", value: "0,5 mm" },
      { label: "Espessura Fatias Máxima", value: "10,0 mm" },
      { label: "Embutidos", value: "Bovino/Ave / Suíno, Bacon" },
      { label: "Queijos", value: "Mussarela / Prato / Lanche Outros tipos sob consulta" },
      { label: "Legumes e Tubérculos", value: "" },
      { label: "Formato de Alimentação", value: "Vertical - Perpendicular a lâmina, com carro de fixação dos produtos" }
    ]
  }
];

// Especificações técnicas em espanhol
const fa150TechnicalSpecsEs: TechnicalSpec[] = [
  {
    title: "CARACTERÍSTICAS ESTRUCTURALES",
    specifications: [
      { label: "Dimensiones (L x A x H) mm", value: "1700 x 780 x 1400" },
      { label: "Altura del compartimento de canal de alimentación del producto", value: "440 mm" },
      { label: "Material Constructivo", value: "Acero inox AISI 304 / Aluminio" },
      { label: "Peso de la Máquina (kg)", value: "160" },
      { label: "Tensión de operación (V)", value: "220 V - Conexión a tierra individual obligatoria" },
      { label: "Consumo (kW/h)", value: "1" },
      { label: "Motores (CV)", value: "3 (3/4 CV - 1/3 CV - 1/8 CV) Trifásico" },
      { label: "Frecuencia (Hz)", value: "60" },
      { label: "Sistema de Seguridad", value: "Las zonas de peligro de la máquina poseen sistema de seguridad, caracterizados por protecciones, fijas, móviles y sensores de seguridad interconectados, garantizando la protección a la salud e integridad física de los operadores conforme los requisitos pertinentes en la NR12 por dictamen técnico y NBR 14009/1997." },
      { label: "Sistema de Comando", value: "Control de los parámetros de laminado por PLC programable con pantalla touch screen." },
      { label: "Sistema de Afilado", value: "Dispositivo integrado a la máquina para afilado en operación específica, con bloqueo de las demás funciones operacionales y con barreras físicas y electrónicas de las partes móviles del equipo." },
      { label: "Sistema de Anclaje", value: "Fijación a través de vibra stop para estabilización durante el funcionamiento." },
      { label: "Sistema de Movimiento", value: "A través de ruedas fijadas en la estructura de sustentación, ajustables conforme la necesidad de movimiento." },
      { label: "Diámetro de la Cuchilla", value: "370 mm" },
      { label: "Material de la Cuchilla", value: "Acero especial con tratamiento térmico, atóxico y antioxidante y/o revestimiento de la superficie con polímero antiadherente." },
      { label: "Cinta Salida", value: "280 mm x 1.000 mm" }
    ]
  },
  {
    title: "CARACTERÍSTICAS PRODUCTIVAS",
    specifications: [
      { label: "Velocidad", value: "Hasta 150 cortes por minuto" },
      { label: "Productividad Media", value: "150 Kg/hora" },
      { label: "Disposición de Laminado", value: "Apilado, Escamado Continuo, Escamado Separado" },
      { label: "Espesor Láminas Mínima", value: "0,5 mm" },
      { label: "Espesor Láminas Máxima", value: "10,0 mm" },
      { label: "Embutidos", value: "Bovino/Ave / Porcino, Tocino" },
      { label: "Quesos", value: "Mozzarella / Plato / Sandwich Otros tipos bajo consulta" },
      { label: "Verduras y Tubérculos", value: "" },
      { label: "Formato de Alimentación", value: "Vertical - Perpendicular a la cuchilla, con carro de fijación de los productos" }
    ]
  }
];

// Dados do produto em ambos idiomas
export const fa150ProductI18n: ProductI18nData = {
  pt: {
    id: 'fa-150',
    name: 'FA-150',
    slug: 'fa-150',
    image: fa150Image,
    imageAlt: 'Fatiadora FA-150 - Máquina industrial para fatiar alimentos',
    description: [
      'A Fatiadora Industrial de Frios e Queijos FA-150 é a solução ideal para pequenas e médias empresas que buscam otimizar a produção de fatiados com qualidade profissional. Projetada para alta performance e durabilidade, esta máquina combina tecnologia avançada com a robustez necessária para o ambiente industrial.',
    ],
    homeTitle: 'Fatiadora FA-150',
    homeDescription: 'Fatiadora FA-150',
    homeFeatures: [
      'Dimensões 1.700 x 780 x 1.400 mm (C × L × A)',
      'Produção de até 150 kg/h',
      'Até 150 cortes por minuto',
      'Fatia duas peças simultaneamente'
    ],
    videoId: '60pGigagpb4',
    videoSectionTitle: 'Veja a FA-150 em ação e descubra como otimizar a sua produção',
    videoTitle: 'FA-150 em ação - Depoimentos',
    technicalTitle: 'Ficha Técnica',
    ctaText: 'Solicite um orçamento',
    ctaUrl: 'https://wa.me/5551999833922?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20os%20produtos%20da%20Soher%20M%C3%A1quinas.',
    specs: fa150TechnicalSpecsPt,
    features: {
      title: 'Tecnologia que eleva o padrão da sua produção',
      content: [
        'Com dimensões compactas de 1700 x 780 x 1400 mm, a FA-150 se integra perfeitamente ao seu espaço de trabalho sem comprometer a funcionalidade. Alcançando uma impressionante capacidade de até 150 fatias por minuto e até 150 kg/h, a FA-150 é ideal para demandas médias.',
        'Construída em aço inox AISI 304 e alumínio, garante máxima higiene e resistência à corrosão, atendendo aos mais rigorosos padrões sanitários da indústria alimentícia. Sua operação é totalmente segura, com sistemas de proteção conforme NR-12 e NBR 14009/1997, e o controle é intuitivo via CLP programável com tela touchscreen.',
        'Equipada com uma lâmina de 370 mm, fabricada em aço especial com tratamento térmico, atóxico e antiferruginoso, a FA-150 oferece cortes precisos e uniformes, essenciais para a qualidade do seu produto final. O sistema de afiação integrado garante sempre o melhor desempenho de corte.'
      ]
    },
    category: 'fatiadores',
    tags: ['industrial', 'media-capacidade', 'aço-inox', 'automática', 'clp']
  },
  es: {
    id: 'fa-150',
    name: 'Cortadora FA-150',
    slug: 'fa-150',
    image: fa150Image,
    imageAlt: 'Cortadora FA-150 - Máquina industrial para cortar alimentos',
    description: [
      'La Cortadora Industrial de Fiambres y Quesos FA-150 es la solución ideal para pequeñas y medianas empresas que buscan optimizar la producción de cortados con calidad profesional. Diseñada para alto rendimiento y durabilidad, esta máquina combina tecnología avanzada con la robustez necesaria para el ambiente industrial.',
    ],
    homeTitle: 'Cortadora FA-150',
    homeDescription: 'Cortadora FA-150',
    homeFeatures: [
      'Dimensiones 1.700 x 780 x 1.400 mm (L × A × Al)',
      'Producción de hasta 150 kg/h',
      'Hasta 150 cortes por minuto',
      'Corta dos piezas simultáneamente'
    ],
    videoId: '60pGigagpb4',
    videoSectionTitle: 'Vea la FA-150 en acción y descubra cómo optimizar su producción',
    videoTitle: 'FA-150 en acción - Testimonios',
    technicalTitle: 'Ficha Técnica',
    ctaText: 'Solicite un presupuesto',
    ctaUrl: 'https://wa.me/5551999833922?text=¡Hola!%20Me%20gustaría%20obtener%20información%20sobre%20los%20productos%20de%20Soher%20Máquinas.',
    specs: fa150TechnicalSpecsEs,
    features: {
      title: 'Tecnología que eleva el estándar de su producción',
      content: [
        'Con dimensiones compactas de 1700 x 780 x 1400 mm, la FA-150 se integra perfectamente a su espacio de trabajo sin comprometer la funcionalidad. Alcanzando una impresionante capacidad de hasta 150 rebanadas por minuto y hasta 150 kg/h, la FA-150 es ideal para demandas medias.',
        'Construida en acero inoxidable AISI 304 y aluminio, garantiza máxima higiene y resistencia a la corrosión, cumpliendo con los más rigurosos estándares sanitarios de la industria alimentaria. Su operación es totalmente segura, con sistemas de protección conforme a las normativas de seguridad, y el control es intuitivo vía PLC programable con pantalla táctil.',
        'Equipada con una cuchilla de 370 mm, fabricada en acero especial con tratamiento térmico, atóxico y antioxidante, la FA-150 ofrece cortes precisos y uniformes, esenciales para la calidad de su producto final. El sistema de afilado integrado garantiza siempre el mejor rendimiento de corte.'
      ]
    },
    category: 'cortadoras',
    tags: ['industrial', 'capacidad-media', 'acero-inox', 'automatica', 'plc']
  }
};

// Funções de conveniência para manter compatibilidade
export const fa150Product = fa150ProductI18n.pt;
export const fa150TechnicalSpecs = fa150TechnicalSpecsPt;