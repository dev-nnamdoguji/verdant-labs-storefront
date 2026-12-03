export type SkinConcern = 'All Formulations' | 'Barrier Repair' | 'Clarifying' | 'Hydration';

export type VolumeSize = '30ml' | '50ml';

export type PurchaseType = 'one-time' | 'subscribe';

export type DeliveryCadence = 'Every 30 Days' | 'Every 60 Days' | 'Every 90 Days';

export const DELIVERY_CADENCES: DeliveryCadence[] = [
  'Every 30 Days',
  'Every 60 Days',
  'Every 90 Days',
];

export interface ProductGalleryItem {
  url: string;
  alt: string;
  caption: string;
}

export interface ProductVariant {
  size: VolumeSize;
  price: number;
  sku: string;
}

export interface Product {
  id: string;
  step: string;
  name: string;
  shortName: string;
  tagline: string;
  concerns: Exclude<SkinConcern, 'All Formulations'>[];
  activeCallout: string;
  concentrationTag: string;
  phLevel: string;
  extractionMethod: string;
  trialMetric: string;
  clinicalSummary: string;
  usageProtocol: string;
  inciList: string;
  imageUrl: string;
  imageAlt: string;
  gallery: ProductGalleryItem[];
  variants: Record<VolumeSize, ProductVariant>;
}

export interface ClinicalIngredient {
  id: string;
  index: string;
  name: string;
  latinName: string;
  origin: string;
  concentration: string;
  clinicalFunction: string;
  studyMetric: string;
  pairedStep: string;
}

export interface QuizQuestion {
  id: string;
  stepLabel: string;
  question: string;
  options: {
    id: string;
    label: string;
    detail: string;
    targetConcern: Exclude<SkinConcern, 'All Formulations'>;
  }[];
}

export const FREE_SHIPPING_THRESHOLD = 75;
export const STANDARD_SHIPPING_FEE = 8;

export const HERO_MEDIA = {
  imageUrl:
    'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1400&q=85',
  imageAlt:
    'Amber glass botanical formulation bottle resting on sculpted timber pedestal in diffused natural studio light',
};

export const BOTANICAL_TEXTURE_MEDIA = {
  imageUrl:
    'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1400&q=85',
  imageAlt:
    'Deep verdant botanical foliage macro texture illustrating cold-pressed chlorophyll and plant lipid sources',
};

export const SKIN_CONCERNS: SkinConcern[] = [
  'All Formulations',
  'Barrier Repair',
  'Clarifying',
  'Hydration',
];

export const PRODUCTS: Product[] = [
  {
    id: 'amino-sage-cleanser',
    step: 'STEP 01',
    name: '01 · Amino-Sage Gel Cleanser',
    shortName: 'Amino-Sage Gel Cleanser',
    tagline: 'Non-stripping amino acid wash that preserves acid mantle lipids.',
    concerns: ['Clarifying', 'Hydration'],
    activeCallout: '3.5% Oat Amino Acids · Salvia Officinalis · pH 5.2',
    concentrationTag: '3.5% Amino Complex',
    phLevel: 'pH 5.2',
    extractionMethod: 'Steam-distilled hydrosol (< 36°C)',
    trialMetric: '96% showed zero post-wash tightness across 14 days',
    clinicalSummary:
      'Formulated without sulfates or soap salts, this translucent micro-foam gel suspends particulate matter and excess sebum while keeping intercellular ceramides intact.',
    usageProtocol:
      'Massage 2 pumps onto damp skin for 45 seconds morning and evening. Rinse with tepid water and pat dry without friction.',
    inciList:
      'Aqua, Salvia Officinalis Leaf Water, Sodium Cocoyl Oat Amino Acids, Glycerin, Centella Asiatica Ferment, Panthenol, Betaine, Citric Acid.',
    imageUrl:
      'https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&w=900&q=85',
    imageAlt:
      'Translucent botanical amino gel cleanser held in clean clinical studio light',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&w=1000&q=85',
        alt: 'Translucent botanical amino gel cleanser texture',
        caption: 'Gel Emulsion Texture',
      },
      {
        url: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1000&q=85',
        alt: 'Fresh sage and centella botanical leaves macro',
        caption: 'Salvia & Centella Source',
      },
      {
        url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=85',
        alt: 'Amber clinical laboratory vessel in diffused natural light',
        caption: 'UV-Shielded Storage',
      },
    ],
    variants: {
      '30ml': { size: '30ml', price: 24, sku: 'VL-01-30' },
      '50ml': { size: '50ml', price: 36, sku: 'VL-01-50' },
    },
  },
  {
    id: 'niacinamide-moss-serum',
    step: 'STEP 02',
    name: '02 · 10% Niacinamide + Moss Serum',
    shortName: '10% Niacinamide + Moss Serum',
    tagline: 'Pore-refining vitamin B3 concentrate buffered with Irish sea moss.',
    concerns: ['Clarifying', 'Barrier Repair'],
    activeCallout: '10% Niacinamide · 2% Chondrus Crispus · Zinc PCA',
    concentrationTag: '10% Niacinamide',
    phLevel: 'pH 5.4',
    extractionMethod: 'Cold bio-fermentation',
    trialMetric: '31% reduction in visible pore congestion at Week 4',
    clinicalSummary:
      'Clinical-grade 10% niacinamide regulates sebaceous flux and visibly refines pore architecture, cushioned by carrageenan-rich Chondrus Crispus to prevent niacin flushing.',
    usageProtocol:
      'Apply 3–4 drops onto slightly damp skin post-cleansing. Press gently into cheeks, T-zone, and neck before moisturizing.',
    inciList:
      'Aqua, Niacinamide (10%), Chondrus Crispus Extract, Zinc PCA, Bio-Fermented Centella Asiatica, Propanediol, Sodium Hyaluronate, Allantoin.',
    imageUrl:
      'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?auto=format&fit=crop&w=900&q=85',
    imageAlt:
      'Minimalist frosted clinical dropper serum bottle on pale stone slab',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?auto=format&fit=crop&w=1000&q=85',
        alt: 'Minimalist frosted clinical dropper serum bottle on stone',
        caption: 'Calibrated Pipette Vessel',
      },
      {
        url: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?auto=format&fit=crop&w=1000&q=85',
        alt: 'Clinical dropper application over glass serum bottle',
        caption: 'Precision 3-Drop Dose',
      },
      {
        url: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1000&q=85',
        alt: 'Botanical marine moss and chlorophyll active origin',
        caption: 'Bio-Fermented Matrix',
      },
    ],
    variants: {
      '30ml': { size: '30ml', price: 46, sku: 'VL-02-30' },
      '50ml': { size: '50ml', price: 64, sku: 'VL-02-50' },
    },
  },
  {
    id: 'ceramide-phytosterol-cream',
    step: 'STEP 03',
    name: '03 · Ceramide Phytosterol Cream',
    shortName: 'Ceramide Phytosterol Cream',
    tagline: 'Multi-lamellar lipid emulsion engineered to halt moisture loss.',
    concerns: ['Barrier Repair', 'Hydration'],
    activeCallout: '5-Ceramide Complex · 4% Oat Phytosterols · Ectoin',
    concentrationTag: '2.5% 5-Ceramides',
    phLevel: 'pH 5.1',
    extractionMethod: 'Cold homogenization emulsion',
    trialMetric: '41% reduction in TEWL measured over 14 days',
    clinicalSummary:
      'Mirrors the human stratum corneum 3:1:1 lipid ratio with five bio-identical ceramides, plant cholesterol analogs, and free fatty acids to rebuild compromised skin walls.',
    usageProtocol:
      'Warm a pearl-sized amount between fingertips and press across face and neck morning and night after serum absorption.',
    inciList:
      'Aqua, Caprylic/Capric Triglyceride, Avena Sativa Kernel Lipids, Ceramide NP, Ceramide AP, Ceramide EOP, Ceramide NS, Ceramide EOS, Ectoin, Squalane.',
    imageUrl:
      'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=900&q=85',
    imageAlt:
      'Frosted glass barrier repair cream jar resting on warm travertine surface',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=1000&q=85',
        alt: 'Frosted glass barrier repair cream jar on travertine stone',
        caption: 'Lamellar Lipid Cream',
      },
      {
        url: 'https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&w=1000&q=85',
        alt: 'Close-up of whipped clinical emulsion viscosity',
        caption: 'Emulsion Density',
      },
      {
        url: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1000&q=85',
        alt: 'Botanical phytosterol source foliage',
        caption: 'Oat & Botanical Lipids',
      },
    ],
    variants: {
      '30ml': { size: '30ml', price: 48, sku: 'VL-03-30' },
      '50ml': { size: '50ml', price: 68, sku: 'VL-03-50' },
    },
  },
  {
    id: 'cold-pressed-squalane-oil',
    step: 'STEP 04',
    name: '04 · Cold-Pressed Squalane Oil',
    shortName: 'Cold-Pressed Squalane Oil',
    tagline: 'Weightless biomimetic oil seal with unrefined hemp omega lipids.',
    concerns: ['Barrier Repair', 'Hydration'],
    activeCallout: '95% Bio-Squalane · 5% Cold-Pressed Hemp Seed',
    concentrationTag: '5% Virgin Hemp',
    phLevel: 'Anhydrous',
    extractionMethod: 'First-press extraction (< 34°C)',
    trialMetric: '0/5 Comedogenicity · 24-hour moisture seal retention',
    clinicalSummary:
      'Pairs non-comedogenic sugarcane-derived squalane with cold-pressed Oregon hemp seed oil to lock in humectants and calm micro-flaking without heavy occlusion.',
    usageProtocol:
      'Press 2–3 drops as the final evening step over Ceramide Phytosterol Cream, or blend 1 drop directly into cream during dry climates.',
    inciList:
      'Squalane (Sugarcane Bio-Fermented), Cannabis Sativa Seed Oil (Cold-Pressed), Tocopherol (Non-GMO Sunflower), Bisabolol.',
    imageUrl:
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=85',
    imageAlt:
      'Clear botanical facial oil dropper bottle paired with fresh eucalyptus leaves',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1000&q=85',
        alt: 'Botanical oil dropper bottle with eucalyptus sprig',
        caption: 'First-Press Lipid Seal',
      },
      {
        url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=85',
        alt: 'Amber dropper vessel resting on timber pedestal',
        caption: 'Cold-Chain Vessel',
      },
      {
        url: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1000&q=85',
        alt: 'Botanical hemp and sugarcane lipid sources',
        caption: 'Unrefined Botanicals',
      },
    ],
    variants: {
      '30ml': { size: '30ml', price: 38, sku: 'VL-04-30' },
      '50ml': { size: '50ml', price: 54, sku: 'VL-04-50' },
    },
  },
];

export const CLINICAL_INGREDIENTS: ClinicalIngredient[] = [
  {
    id: 'centella',
    index: '01',
    name: 'Bio-Fermented Centella',
    latinName: 'Centella asiatica · Triterpene Filtrate',
    origin: 'Jeju Island, South Korea',
    concentration: '4.0% Standardized Active',
    clinicalFunction:
      'Fermentation cleaves asiaticoside and madecassoside molecules to smaller Daltons, speeding epidermal calming and visibly reducing reactive redness within 14 days.',
    studyMetric: '38% reduction in erythema index (14-day split-face assay)',
    pairedStep: 'Featured in Step 01 & Step 02',
  },
  {
    id: 'ceramides',
    index: '02',
    name: '5-Ceramide Complex',
    latinName: 'Ceramide NP / AP / EOP / NS / EOS',
    origin: 'Bio-Identical Fermentation, Basel',
    concentration: '2.5% Multi-Lamellar Ratio (3:1:1)',
    clinicalFunction:
      'Reconstructs intercellular mortar in compromised skin barriers, restoring lamellar lipid sheets and preventing transepidermal water loss under dry or retinoid-stressed conditions.',
    studyMetric: '41% reduction in TEWL measured via Tewameter (n=128)',
    pairedStep: 'Featured in Step 03',
  },
  {
    id: 'hemp-seed',
    index: '03',
    name: 'Cold-Pressed Hemp Seed',
    latinName: 'Cannabis sativa L. · Virgin Lipid Fraction',
    origin: 'Willamette Valley, Oregon',
    concentration: '5.0% Unrefined Cold-Press (< 34°C)',
    clinicalFunction:
      'Preserves heat-sensitive gamma-linolenic acid (GLA) and phytosterols in an optimal 3:1 omega-6 to omega-3 ratio to soften rough texture without clogging pores.',
    studyMetric: '0/5 Comedogenicity Rating · 100% cold-chain preserved',
    pairedStep: 'Featured in Step 04',
  },
];

export const SKIN_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'primary-goal',
    stepLabel: '01 / 03',
    question: 'What is your primary skin barrier priority right now?',
    options: [
      {
        id: 'barrier',
        label: 'Sensitivity, tightness, or redness',
        detail: 'Focus on lamellar lipid restoration and calm pH balance.',
        targetConcern: 'Barrier Repair',
      },
      {
        id: 'clarify',
        label: 'Congestion, visible pores, or excess oil',
        detail: 'Regulate sebum flux without stripping the acid mantle.',
        targetConcern: 'Clarifying',
      },
      {
        id: 'hydrate',
        label: 'Dehydration, flaking, or dull finish',
        detail: 'Layer humectants and biomimetic squalane occlusion.',
        targetConcern: 'Hydration',
      },
    ],
  },
  {
    id: 'midday-feel',
    stepLabel: '02 / 03',
    question: 'How does your skin feel four hours after cleansing?',
    options: [
      {
        id: 'tight',
        label: 'Tight across cheeks and reactive to weather',
        detail: 'Indicates depleted stratum corneum ceramides.',
        targetConcern: 'Barrier Repair',
      },
      {
        id: 'shiny',
        label: 'Balanced cheeks with shine along the T-zone',
        detail: 'Benefits from 10% niacinamide and zinc buffering.',
        targetConcern: 'Clarifying',
      },
      {
        id: 'parched',
        label: 'Matte with fine dehydration lines around eyes',
        detail: 'Needs multi-weight moisture lock and omega lipids.',
        targetConcern: 'Hydration',
      },
    ],
  },
  {
    id: 'routine-pace',
    stepLabel: '03 / 03',
    question: 'Which formulation texture fits your daily cadence?',
    options: [
      {
        id: 'cushion',
        label: 'Rich, comforting barrier cream cushion',
        detail: 'Maximum lipid density for AM/PM protection.',
        targetConcern: 'Barrier Repair',
      },
      {
        id: 'weightless',
        label: 'Fast-absorbing aqueous gel & serum layers',
        detail: 'Breathable clarity under mineral sunscreen.',
        targetConcern: 'Clarifying',
      },
      {
        id: 'botanical-seal',
        label: 'Serum + botanical oil evening seal',
        detail: 'Supple finish with cold-pressed squalane lock.',
        targetConcern: 'Hydration',
      },
    ],
  },
];
