import { CategoryId, Product } from '../types/store';

export const HERO_IMAGE = '/src/assets/images/hero_kora_editorial_1795802704443.jpg';

export const CATEGORIES: CategoryId[] = [
  'Todos',
  'Ropa',
  'Maquillaje',
  'LEGO',
  'Hot Wheels',
  'Accesorios',
];

export const PRODUCTS: Product[] = [
  {
    id: 'blazer-lino-atelier',
    sku: 'KR-RP-101',
    name: 'Conjunto Blazer Lino Oversize y Pantalón Plisado',
    brand: 'Kora Studio',
    category: 'Ropa',
    price: 68.9,
    originalPrice: 84.0,
    tag: 'Nuevo',
    rating: 4.9,
    reviewCount: 142,
    image: '/src/assets/images/prod_ropa_blazer_1795802705201.jpg',
    description:
      'Sastrería relajada de corte amplio confeccionada en mezcla ligera de lino y algodón orgánico. Incluye blazer cruzado color carbón y pantalón de pinzas tiro alto.',
    details: [
      'Composición: 55% Lino europeo, 45% Algodón peinado',
      'Corte holgado estructurado con forro interior transpirable',
      'Lavado en ciclo delicado en frío',
    ],
    variantLabel: 'Talla',
    variants: [
      { id: 'xs', label: 'XS', stock: 8 },
      { id: 's', label: 'S', stock: 14 },
      { id: 'm', label: 'M', stock: 19 },
      { id: 'l', label: 'L', stock: 11 },
    ],
  },
  {
    id: 'paleta-terracota-labial',
    sku: 'KR-MK-204',
    name: 'Set Dúo Labial Velvet & Paleta 12 Tonos Terracota',
    brand: 'Aura & Luna',
    category: 'Maquillaje',
    price: 28.5,
    originalPrice: 36.0,
    tag: 'Más vendido',
    rating: 4.8,
    reviewCount: 289,
    image: '/src/assets/images/prod_maquillaje_paleta_1795802706694.jpg',
    description:
      'Colección completa de alta pigmentación con 12 sombras mate y satinadas de larga duración, acompañada de labial mate aterciopelado y gloss hidratante.',
    details: [
      'Fórmula vegana libre de parabenos y crueldad animal',
      'Acabado modulable sin pliegues hasta 12 horas',
      'Incluye espejo panorámico integrado en el estuche',
    ],
    variantLabel: 'Tono de Labial',
    variants: [
      { id: 'carmesi', label: 'Carmesí Mate', swatchHex: '#8E1B22', stock: 22 },
      { id: 'terracota', label: 'Rose Velour', swatchHex: '#A6565C', stock: 17 },
      { id: 'nude', label: 'Durazno Nude', swatchHex: '#C98A7B', stock: 15 },
    ],
  },
  {
    id: 'lego-superdeportivo-bonsai',
    sku: 'KR-LG-308',
    name: 'Set Constructor Superdeportivo GT & Bonsái Sakura',
    brand: 'BrickCraft Series',
    category: 'LEGO',
    price: 79.9,
    originalPrice: 92.0,
    tag: 'Edición Dúo',
    rating: 4.9,
    reviewCount: 94,
    image: '/src/assets/images/prod_lego_deportivo_1795802706649.jpg',
    description:
      'Combo para armar y exhibir: modelo de carreras a escala con dirección funcional y alerón trasero junto al set botánico de cerezo japonés con base tipo madera.',
    details: [
      '1,420 piezas de precisión compatibles con sistemas estándar',
      'Manual impreso paso a paso para construcción dual',
      'Recomendado a partir de 10 años y coleccionistas adultos',
    ],
    variantLabel: 'Edición',
    variants: [
      { id: 'duo', label: 'Pack Dúo (1,420 pzas)', stock: 9, priceDelta: 0 },
      { id: 'auto', label: 'Solo Superdeportivo', stock: 14, priceDelta: -25 },
      { id: 'bonsai', label: 'Solo Bonsái Sakura', stock: 16, priceDelta: -35 },
    ],
  },
  {
    id: 'hotwheels-trio-gt',
    sku: 'KR-HW-412',
    name: 'Trío Colección Escala 1:64 GT Racing Metal',
    brand: 'Hot Wheels Premium',
    category: 'Hot Wheels',
    price: 18.9,
    originalPrice: 24.0,
    tag: 'Stock limitado',
    rating: 5.0,
    reviewCount: 215,
    image: '/src/assets/images/prod_hotwheels_racing_1795802708358.jpg',
    description:
      'Tres superdeportivos de carrocería y chasis metálico die-cast con llantas de goma Real Riders y acabados de competición en rubí, negro mate y amarillo circuito.',
    details: [
      'Escala 1:64 con detalles tampografiados de alta definición',
      'Llantas de caucho y ejes reforzados de baja fricción',
      'Presentación individual en blíster protector de colección',
    ],
    variantLabel: 'Selección',
    variants: [
      { id: 'trio', label: 'Trío Completo (#8, #24, #7)', swatchHex: '#DC2626', stock: 12, priceDelta: 0 },
      { id: 'rubi', label: 'Individual Rubí #8', swatchHex: '#991B1B', stock: 18, priceDelta: -11 },
      { id: 'stealth', label: 'Individual Negro Mate #24', swatchHex: '#18181B', stock: 15, priceDelta: -11 },
    ],
  },
  {
    id: 'sudadera-cargo-streetwear',
    sku: 'KR-RP-119',
    name: 'Sudadera Boxy Heavyweight & Cargo Utilitario',
    brand: 'Urban District',
    category: 'Ropa',
    price: 54.9,
    tag: 'Tendencia',
    rating: 4.7,
    reviewCount: 176,
    image: '/src/assets/images/prod_ropa_streetwear_1795802705808.jpg',
    description:
      'Conjunto urbano de algodón pesado 420 GSM con lavado mineral azul pizarra. Sudadera de hombros caídos combinada con pantalón cargo multibolsillo con broches metálicos.',
    details: [
      'Algodón French Terry de 420 g/m² con acabado prelavado',
      '6 bolsillos funcionales con solapa reforzada',
      'Calce relajado unisex',
    ],
    variantLabel: 'Talla',
    variants: [
      { id: 's', label: 'S', stock: 10 },
      { id: 'm', label: 'M', stock: 21 },
      { id: 'l', label: 'L', stock: 16 },
      { id: 'xl', label: 'XL', stock: 7 },
    ],
  },
  {
    id: 'lumina-rubor-serum',
    sku: 'KR-MK-218',
    name: 'Rubor Líquido Lumina & Sérum Hialurónico Glow',
    brand: 'Lumina Skin',
    category: 'Maquillaje',
    price: 24.9,
    originalPrice: 31.0,
    rating: 4.9,
    reviewCount: 163,
    image: '/src/assets/images/prod_maquillaje_skincare_1795802706441.jpg',
    description:
      'Rutina de piel luminosa en tres piezas: sérum hidratante con ácido hialurónico triple peso molecular, rubor líquido sedoso de larga fijación y brocha kabuki ultrasuave.',
    details: [
      'Sérum 30 ml + Rubor líquido 15 ml + Brocha sintética densa',
      'Acabado jugoso no comedogénico apto para piel sensible',
      'Sin fragancias sintéticas',
    ],
    variantLabel: 'Tono de Rubor',
    variants: [
      { id: 'peach', label: 'Peach Glow', swatchHex: '#E0907C', stock: 24 },
      { id: 'rose', label: 'Soft Rose', swatchHex: '#C46E7A', stock: 19 },
      { id: 'berry', label: 'Warm Berry', swatchHex: '#9A4458', stock: 12 },
    ],
  },
  {
    id: 'lego-explorador-espacial',
    sku: 'KR-LG-324',
    name: 'Misión Explorador Espacial & Mecha Modular 01',
    brand: 'BrickCraft Space',
    category: 'LEGO',
    price: 64.5,
    tag: 'Novedad',
    rating: 4.8,
    reviewCount: 78,
    image: '/src/assets/images/prod_lego_espacial_1795802708052.jpg',
    description:
      'Transbordador orbital articulado con cabina traslúcida ámbar, compuertas de carga abatibles y robot explorador articulado con herramientas intercambiables.',
    details: [
      '980 bloques moldeados de alta resistencia ABS',
      'Tren de aterrizaje retráctil y paneles solares móviles',
      'Incluye placa informativa para repisa',
    ],
    variantLabel: 'Presentación',
    variants: [
      { id: 'completo', label: 'Set Completo (980 pzas)', stock: 13 },
      { id: 'exhibicion', label: 'Con Vitrina Acrílica', stock: 6, priceDelta: 15 },
    ],
  },
  {
    id: 'set-bolso-gafas-aros',
    sku: 'KR-AC-505',
    name: 'Bolso Crossbody Estructurado & Set Lentes Carei',
    brand: 'Aurélie Essentials',
    category: 'Accesorios',
    price: 42.0,
    originalPrice: 52.0,
    rating: 4.8,
    reviewCount: 118,
    image: '/src/assets/images/prod_accesorios_bolso_1795802708628.jpg',
    description:
      'Trío de esenciales diarios: bolso bandolera de piel vegana granulada con herrajes dorados cepillados, gafas de sol en acetato carey con filtro UV400 y arracadas baño oro.',
    details: [
      'Bolso 22 × 16 × 7 cm con correa ajustable',
      'Lentes de acetato con protección solar UV400 categoría 3',
      'Arracadas hipoalergénicas libres de níquel',
    ],
    variantLabel: 'Acabado',
    variants: [
      { id: 'negro', label: 'Negro Mate / Carey', swatchHex: '#18181B', stock: 16 },
      { id: 'marfil', label: 'Marfil / Carey', swatchHex: '#E5E0D8', stock: 9 },
    ],
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Valeria Mendoza',
    city: 'Ciudad de México',
    purchased: 'Set Maquillaje Aura & Blazer Lino',
    quote:
      'Pedí el blazer de lino para la oficina y el set de maquillaje en la misma caja. Llegó en 48 horas con empaque impecable y la talla S me quedó exacta.',
  },
  {
    id: 't2',
    name: 'Diego Santamaría',
    city: 'Guadalajara',
    purchased: 'Trío Hot Wheels GT & LEGO Espacial',
    quote:
      'Por fin una tienda donde puedo pedir sets de construcción y autos a escala con pago contra entrega sin complicaciones. Los Hot Wheels vienen en blíster perfecto.',
  },
  {
    id: 't3',
    name: 'Camila Herrera',
    city: 'Monterrey',
    purchased: 'Sudadera Boxy & Rubor Lumina',
    quote:
      'La tela de la sudadera se siente gruesa y duradera, nada genérica, y el rubor líquido dura todo el día. Muy fácil elegir variantes y hacer seguimiento.',
  },
];
