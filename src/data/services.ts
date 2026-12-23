import type {
  BundleId,
  EmergencySurchargeId,
  QuoteLineItem,
  QuoteState,
  QuoteTotals,
  ServiceId,
  TimeWindowId,
} from '../types/quote';

/**
 * ============================================================================
 * EDITABLE CONSTANTS — UPDATE ONCE HERE TO REFLECT SITEWIDE
 * ============================================================================
 */

/** Verified Google Business Profile review link (wired to review cards & footer). */
export const GOOGLE_REVIEW_URL = 'https://g.page/r/CUK7V8iknteYEBM/review';

/** Warranty coverage duration (months) & mileage limit (miles). */
export const WARRANTY_MONTHS = 12;
export const WARRANTY_MILES = 12000;

/** Refundable/credited appointment deposit in USD (credited toward final bill). */
export const BOOKING_DEPOSIT = 25;

/** Editable optional emergency / after-hours / holiday callout surcharges (USD). */
export const EMERGENCY_SURCHARGES: {
  id: EmergencySurchargeId;
  label: string;
  shortLabel: string;
  amount: number;
  description: string;
}[] = [
  {
    id: 'none',
    label: 'Standard Scheduling ($0)',
    shortLabel: 'Standard ($0)',
    amount: 0,
    description: 'Normal Mon–Sun 9 AM–5 PM & Mon–Fri 5–7 PM appointment hours.',
  },
  {
    id: 'same-day-rush',
    label: 'Same-Day Rush Dispatch (+$35)',
    shortLabel: 'Same-Day Rush (+$35)',
    amount: 35,
    description: 'Priority same-day driveway dispatch when schedule allows.',
  },
  {
    id: 'after-hours',
    label: 'After-Hours Emergency (Post-7 PM) (+$55)',
    shortLabel: 'Post-7 PM (+$55)',
    amount: 55,
    description: 'Urgent evening callout after 7:00 PM (battery, no-start, scan).',
  },
  {
    id: 'holiday',
    label: 'Major Holiday Callout (+$65)',
    shortLabel: 'Holiday (+$65)',
    amount: 65,
    description: 'Priority driveway service on major US holidays.',
  },
];

/** Editable BMW / European Coding flat-rate package range (zero parts cost). */
export const BMW_CODING_PACKAGE = {
  minPrice: 65,
  maxPrice: 120,
  defaultQuotePrice: 85,
  priceRangeDisplay: '$65–$120',
  batteryRegPrice: 85,
} as const;

/**
 * Editable checkout URL for Digital Gift Cards (Square eGift Cards or Stripe Payment Link).
 * Leave empty '' to use the built-in instant SMS/Email Gift Card Request flow.
 */
export const GIFT_CARD_CHECKOUT_URL = '';

export const GIFT_CARD_PRESETS = [50, 75, 100, 200] as const;

/**
 * Editable Workmanship Guarantee copy (automatically references WARRANTY_MONTHS / WARRANTY_MILES).
 */
export const WORKMANSHIP_GUARANTEE = {
  badge: `${WARRANTY_MONTHS}-Mo / ${(WARRANTY_MILES / 1000).toFixed(0)}k-Mi Warranty`,
  shortBadge: 'Workmanship Guarantee',
  sourcedSummary: `Parts + Labor Covered (${WARRANTY_MONTHS} mo / ${(WARRANTY_MILES / 1000).toFixed(0)}k mi workmanship + manufacturer/store parts warranty)`,
  byopSummary: `Labor-Only Coverage (${WARRANTY_MONTHS} mo / ${(WARRANTY_MILES / 1000).toFixed(0)}k mi workmanship on installation; parts covered by your supplier)`,
  fullText: `Workmanship Guarantee — ${WARRANTY_MONTHS} months / ${WARRANTY_MILES.toLocaleString()} miles on flat-rate workmanship, backed by clear written service records. Customer-supplied parts carry labor-only coverage; Chibori-sourced parts carry manufacturer/store warranty.`,
} as const;

export const LEAD_SOURCE_OPTIONS = [
  'Google Search / Maps',
  'Friend / Referral',
  'YouTube (ChiBori Garage)',
  'Car Forum',
  'Other',
] as const;

/**
 * CHIBORI AUTO WORKS — CENTRAL BUSINESS CONFIGURATION
 */
export const BUSINESS = {
  name: 'Chibori Auto Works',
  shortName: 'ChiBori',
  websiteUrl: 'https://www.chiboriautoworks.com',
  owner: 'Christopher Niemi',
  role: 'Owner & Lead Technician',
  phoneDisplay: '(224) 634-4206',
  phoneRaw: '2246344206',
  email: 'chiboriautoworks@gmail.com',
  regionLabel: 'Northwest Chicagoland, IL',
  hours: {
    weekday: 'Mon – Fri: 9:00 AM – 5:00 PM',
    weekdayEvening: '5:00 PM – 7:00 PM by appointment for quick jobs',
    weekend: 'Sat – Sun: 9:00 AM – 5:00 PM',
    weekendEdge: 'Open weekends when 4 out of 5 local shops are closed',
  },
  youtube: {
    channelName: 'ChiBori Garage',
    channelUrl: 'https://www.youtube.com/@ChiBoriGarage',
    featuredVideoId: 'Y-foUNP7P0Q',
    featuredVideoUrl: 'https://youtu.be/Y-foUNP7P0Q',
    featuredTitle: 'Will This 2014 Chrysler 300 Start After Sitting for 4 Years?',
    featuredEpisodeLabel: 'Episode 01 · Revival Build',
  },
  googleReviewsUrl: GOOGLE_REVIEW_URL,
  webhookUrl: '',
  payments: ['Square Tap-to-Pay', 'Zelle', 'Cash'],
} as const;

export interface OfficialTown {
  name: string;
  slug: string;
  state: string;
  county: string;
  zips: readonly string[];
  driveNote: string;
  localHighlight: string;
  popularServices: readonly string[];
}

export const OFFICIAL_TOWNS: readonly OfficialTown[] = [
  {
    name: 'Algonquin',
    slug: 'algonquin-il',
    state: 'IL',
    county: 'McHenry & Kane Counties',
    zips: ['60102'],
    driveNote: 'Core dispatch zone · Same-week & weekend slots open',
    localHighlight:
      'Fast mobile coverage from Randall Road neighborhoods to Fox River driveways—zero waiting room trips.',
    popularServices: [
      '4-Wheel Brake Pads & Rotors ($400 Limited-Time)',
      'The Driveway Refresh Oil + Cabin Filter ($100)',
      'Launch X431 OBD-II Diagnostics ($65)',
    ],
  },
  {
    name: 'Barrington',
    slug: 'barrington-il',
    state: 'IL',
    county: 'Lake & Cook Counties',
    zips: ['60010', '60011'],
    driveNote: 'BMW & European driveway specialty popular here · Weekend slots open',
    localHighlight:
      'Dealer-grade BMW, Audi, Porsche & Mercedes driveway care—BimmerCode coding, AGM battery registration, and OEM zero-markup brakes.',
    popularServices: [
      'BMW / Euro Coding Package ($65–$120)',
      'Battery Replacement + BMW/Euro Registration ($85)',
      '4-Wheel Brake Pads & Rotors ($400 Limited-Time)',
    ],
  },
  {
    name: 'Carpentersville',
    slug: 'carpentersville-il',
    state: 'IL',
    county: 'Kane County',
    zips: ['60110'],
    driveNote: 'Fast mobile arrival · Evening quick-job & weekend slots open',
    localHighlight:
      'Quick weekday evening 5–7 PM appointments and full Sat–Sun availability right in your driveway.',
    popularServices: [
      'Standard Oil & Filter Change ($75 labor)',
      'Battery Replacement & Terminal Seal ($65 / +$25)',
      'OBD-II Multi-Module Scan ($65 · $25 credited)',
    ],
  },
  {
    name: 'Crystal Lake',
    slug: 'crystal-lake-il',
    state: 'IL',
    county: 'McHenry County',
    zips: ['60012', '60014', '60039'],
    driveNote: 'Core dispatch zone · Full brake & oil driveway service available',
    localHighlight:
      'Serving Route 14, Three Oaks, and Crystal Lake residential driveways 7 days a week with torque-verified work.',
    popularServices: [
      '4-Wheel Brake Pads & Rotors ($400 Limited-Time)',
      'Pre-Purchase / Seller Inspection ($110)',
      'Multi-Car Household Saver (-$15 off 2nd car)',
    ],
  },
  {
    name: 'Elgin',
    slug: 'elgin-il',
    state: 'IL',
    county: 'Kane & Cook Counties',
    zips: ['60120', '60121', '60123', '60124'],
    driveNote: 'Zero callout markup · Diagnostics & multi-car visits available',
    localHighlight:
      'Transparent flat-rate driveway maintenance across west & east Elgin with zero surprise shop supply charges.',
    popularServices: [
      'Brake Pads & Rotors ($210/axle · $400 all 4)',
      'Launch X431 Diagnostics ($65 · $25 credited)',
      'Headlight Restoration ($75–$110/pair)',
    ],
  },
  {
    name: 'Huntley',
    slug: 'huntley-il',
    state: 'IL',
    county: 'McHenry & Kane Counties',
    zips: ['60142'],
    driveNote: 'Popular for 2-car household visits · Weekend slots open',
    localHighlight:
      'Ideal for Del Webb Sun City, Talamore, and Route 47 commuters—knock out two family vehicles in one weekend driveway visit.',
    popularServices: [
      'Multi-Car Household Oil & Filter Visits (-$15 2nd car)',
      'The Driveway Refresh Bundle ($100)',
      'Tire Rotation + Tread/PSI Report ($40)',
    ],
  },
  {
    name: 'Lake in the Hills',
    slug: 'lake-in-the-hills-il',
    state: 'IL',
    county: 'McHenry County',
    zips: ['60156'],
    driveNote: 'Core dispatch zone · Fast driveway response 7 days a week',
    localHighlight:
      'Minutes away for quick evening oil/battery jobs and weekend 4-wheel brake overhauls with protective drip mats.',
    popularServices: [
      '4-Wheel Brake Pads & Rotors ($400 Limited-Time)',
      'The Driveway Refresh ($100 flat labor)',
      'Seller Inspection-Ready Report ($110)',
    ],
  },
  {
    name: 'South Barrington',
    slug: 'south-barrington-il',
    state: 'IL',
    county: 'Cook County',
    zips: ['60010'],
    driveNote: 'BMW / Euro battery registration & torque-verified brake service',
    localHighlight:
      'White-glove driveway maintenance near The Arboretum—bring your FCP Euro OEM parts or let us source at exact receipt cost.',
    popularServices: [
      'BMW / European Coding Package ($65–$120)',
      'OEM-Spec Brakes & Split-Beam Torque ($210/axle · $400 all 4)',
      'Engine Bay Detail & Dressing ($45–$65)',
    ],
  },
] as const;

export const NEARBY_ZIPS: Record<string, string> = {
  '60013': 'Cary',
  '60118': 'West Dundee / East Dundee',
  '60136': 'Gilberts',
  '60192': 'Hoffman Estates',
  '60195': 'Hoffman Estates',
  '60067': 'Palatine',
  '60074': 'Palatine',
  '60050': 'McHenry',
  '60051': 'McHenry',
  '60098': 'Woodstock',
  '60107': 'Streamwood',
  '60103': 'Bartlett',
  '60177': 'South Elgin',
  '60174': 'St. Charles',
  '60175': 'St. Charles',
  '60021': 'Fox River Grove',
  '60047': 'Lake Zurich',
};

export const EURO_MAKES = [
  'BMW',
  'Audi',
  'Mercedes-Benz',
  'Porsche',
  'Volkswagen',
  'VW',
  'MINI',
];

export const POPULAR_MAKES = [
  'BMW',
  'Toyota',
  'Honda',
  'Ford',
  'Chevrolet',
  'Chrysler',
  'Jeep',
  'Subaru',
  'Audi',
  'Mercedes-Benz',
  'Volkswagen',
  'Porsche',
  'Mazda',
  'Hyundai',
  'Kia',
  'Lexus',
  'Acura',
  'Nissan',
  'Dodge',
  'RAM',
  'GMC',
];

export interface ServiceDefinition {
  id: ServiceId;
  name: string;
  shortName: string;
  basePrice: number;
  priceDisplay: string;
  partsNote: string;
  durationLabel: string;
  hours: number;
  description: string;
  highlights: string[];
  badge?: string;
}

export const SERVICES: ServiceDefinition[] = [
  {
    id: 'obd-scan',
    name: 'Mobile Callout / OBD-II Diagnostic Scan',
    shortName: 'OBD-II Diagnostic Scan',
    basePrice: 65,
    priceDisplay: '$65',
    partsNote: 'Flat rate',
    durationLabel: '0.5 hr',
    hours: 0.5,
    description:
      'Launch X431 PROS ELITE full multi-module scan & live-data readout right in your driveway.',
    highlights: [
      'Engine, ABS, SRS, transmission & body modules',
      'Live sensor telemetry & fault code report',
      '$25 credited toward repair if booked',
    ],
    badge: '$25 Repair Credit',
  },
  {
    id: 'oil-change',
    name: 'Standard Oil & Filter Change (Labor)',
    shortName: 'Oil & Filter Change',
    basePrice: 75,
    priceDisplay: '$75',
    partsNote: '+ parts (0% markup)',
    durationLabel: '1.0 hr',
    hours: 1.0,
    description:
      'Full warm drain & refill, new OEM-spec filter, drain plug torque & leak check, plus maintenance light reset.',
    highlights: [
      'Split-beam torque verified drain plug',
      'Clean drip-free driveway mat protection',
      'Service interval & dash reminder reset',
    ],
  },
  {
    id: 'air-filter',
    name: 'Cabin / Engine Air Filter Add-On (Labor)',
    shortName: 'Cabin / Engine Air Filter',
    basePrice: 35,
    priceDisplay: '$35',
    partsNote: '+ parts (0% markup)',
    durationLabel: '0.25–0.5 hr',
    hours: 0.35,
    description:
      'Quick driveway filter swap that saves $60+ compared to quick-lube chain upsells.',
    highlights: [
      'Housings vacuumed & inspected',
      'Only $25 when bundled in The Driveway Refresh',
      'Saves $60+ vs. quick-lube upsells',
    ],
  },
  {
    id: 'battery',
    name: 'Battery Replacement (Labor)',
    shortName: 'Battery Replacement',
    basePrice: 65,
    priceDisplay: '$65 / $85',
    partsNote: '+ parts if supplied',
    durationLabel: '0.5 hr',
    hours: 0.5,
    description:
      'Old battery removal, terminal cleaning, new battery install, and alternator charging check. $85 includes BMW / European battery registration.',
    highlights: [
      '$65 standard · $85 with BMW / Euro registration',
      'Terminal corrosion cleanup & protectant',
      'Alternator & resting voltage check',
    ],
  },
  {
    id: 'ppi-inspection',
    name: 'Pre-Purchase or Seller Inspection',
    shortName: 'Buyer / Seller Inspection',
    basePrice: 110,
    priceDisplay: '$110',
    partsNote: 'Flat rate · Stamped PDF',
    durationLabel: '1.0 hr',
    hours: 1.0,
    description:
      'For Used-Car Buyers (pre-purchase check + $25 future maintenance credit) OR Used-Car Sellers ("Inspection-Ready Report" stamped PDF scorecard for Craigslist/AutoTrader listings).',
    highlights: [
      'Full Launch X431 multi-module scan + battery test',
      'Brakes, tires, fluids, leaks & suspension scorecard',
      'Buyer negotiation report OR Seller stamped listing PDF',
    ],
  },
  {
    id: 'brakes',
    name: 'Brake Pads & Rotors (Labor)',
    shortName: 'Brake Pads & Rotors',
    basePrice: 210,
    priceDisplay: '$210 / axle · $400 all 4',
    partsNote: '+ parts (0% markup)',
    durationLabel: '2.0 hrs / axle',
    hours: 2.0,
    description:
      'New pads & rotors, hub face prep, caliper slide pin cleaning & silicone lubrication, hardware check, and split-beam torque verification. Limited-time $400 all-4 special (reg. $450).',
    highlights: [
      '$210 per axle or $400 all 4 wheels (Limited Time: Reg. $450 — Save $50)',
      'Caliper slide pin clean, lube & hardware check',
      'Every caliper bolt & lug nut torque-verified',
    ],
    badge: 'Limited Time: $400 All 4 (Reg. $450)',
  },
  {
    id: 'euro-specialty',
    name: 'BMW / European Specialty & Coding',
    shortName: 'BMW / Euro Coding & Tier',
    basePrice: 15,
    priceDisplay: '+$15–$25 · Coding $65–$120',
    partsNote: 'Zero parts cost on coding',
    durationLabel: '0.5–1.0 hr',
    hours: 0.5,
    description:
      '+$15–$25 Euro specialty tier on standard maintenance, or our $65–$120 flat BMW / European Coding Package (G30/G20, E90/E60/F10/F30, VW/Audi).',
    highlights: [
      'BMW G30 / G20 & E90/F10/F30 BimmerCode unlocks',
      'Zero parts cost · Done in your driveway in 30–45 min',
      'Electronic parking brake & AGM battery registration ($85)',
    ],
  },
];

/**
 * Editable High-Margin Quick On-Site Add-Ons & Mechanical Packages
 * Update any price, range, or duration right here.
 */
export interface QuickAddonDefinition {
  id: string;
  name: string;
  category: 'Appearance & Quick Wins' | 'Preventative Maintenance' | 'Under-Hood & Fluids';
  priceDisplay: string;
  estimateAmount: number;
  isRange?: boolean;
  partsNote: string;
  durationLabel: string;
  hours: number;
  description: string;
}

export const QUICK_ADDONS: QuickAddonDefinition[] = [
  {
    id: 'headlight-restoration',
    name: 'Headlight Restoration (Pair)',
    category: 'Appearance & Quick Wins',
    priceDisplay: '$75–$110 / pair',
    estimateAmount: 85,
    isRange: true,
    partsNote: 'Includes UV clear seal',
    durationLabel: '0.75 hr',
    hours: 0.75,
    description:
      'Multi-stage wet sanding, machine compound/polish, and UV ceramic clear-coat seal to restore night visibility and curb appeal.',
  },
  {
    id: 'engine-bay-detail',
    name: 'Engine Bay Detail & Dressing',
    category: 'Appearance & Quick Wins',
    priceDisplay: '$45–$65',
    estimateAmount: 55,
    isRange: true,
    partsNote: 'Supplies included',
    durationLabel: '0.5 hr',
    hours: 0.5,
    description:
      'Safe water-controlled degrease, dry air purge, and non-greasy OEM satin trim dressing—great before selling or after an oil change.',
  },
  {
    id: 'wiper-washer',
    name: 'Wiper Blade Swap + Washer Fluid Top-Off',
    category: 'Appearance & Quick Wins',
    priceDisplay: '$20',
    estimateAmount: 20,
    partsNote: '+ blades at $0 markup',
    durationLabel: '0.2 hr',
    hours: 0.2,
    description:
      'Fresh beam wiper install (front/rear) plus Illinois winter-grade washer fluid top-off while we are already at your car.',
  },
  {
    id: 'tire-rotation',
    name: 'Tire Rotation + Tread & PSI Report',
    category: 'Preventative Maintenance',
    priceDisplay: '$40',
    estimateAmount: 40,
    partsNote: 'Torque-verified lugs',
    durationLabel: '0.5 hr',
    hours: 0.5,
    description:
      'Pattern-correct rotation, split-beam torque verification, 32nds tread depth measurement, and door-jamb PSI calibration.',
  },
  {
    id: 'terminal-seal',
    name: 'Battery Terminal Cleaning & Seal',
    category: 'Preventative Maintenance',
    priceDisplay: '$25',
    estimateAmount: 25,
    partsNote: 'Protector included',
    durationLabel: '0.25 hr',
    hours: 0.25,
    description:
      'Neutralize acid corrosion, wire-brush posts & clamps, tighten connections, and coat with anti-corrosion dielectric sealant.',
  },
  {
    id: 'key-fob-battery',
    name: 'Key Fob Battery Swap',
    category: 'Appearance & Quick Wins',
    priceDisplay: '$10–$15',
    estimateAmount: 12,
    isRange: true,
    partsNote: 'Fresh CR2032 / lithium cell included',
    durationLabel: '0.1 hr',
    hours: 0.1,
    description:
      'Quick swap for weak smart-key / BMW comfort-access fobs while servicing your car—no dealership $40 fob markup.',
  },
  {
    id: 'serpentine-belt',
    name: 'Serpentine Belt & Tensioner Package',
    category: 'Under-Hood & Fluids',
    priceDisplay: '$135+',
    estimateAmount: 135,
    isRange: true,
    partsNote: '+ parts (0% markup)',
    durationLabel: '1.25 hrs',
    hours: 1.25,
    description:
      'Replace cracked/squealing accessory belt, automatic tensioner, and idler pulleys before a roadside snap leaves you stranded.',
  },
  {
    id: 'spark-plugs-coils',
    name: 'Spark Plugs & Ignition Coils',
    category: 'Under-Hood & Fluids',
    priceDisplay: '$120+',
    estimateAmount: 120,
    isRange: true,
    partsNote: '+ parts (0% markup)',
    durationLabel: '1.0–1.75 hrs',
    hours: 1.25,
    description:
      'Inline-4, B58 inline-6, and V6 plug & coil refreshes—torqued to exact OEM spec to eliminate misfires and restore MPG.',
  },
  {
    id: 'fluid-services',
    name: 'Fluid Services (Brake Bleed, Coolant, Diffs / Transfer Case)',
    category: 'Under-Hood & Fluids',
    priceDisplay: '$85–$140',
    estimateAmount: 95,
    isRange: true,
    partsNote: '+ OEM-spec fluid (0% markup)',
    durationLabel: '1.0 hr',
    hours: 1.0,
    description:
      'Pressure brake fluid flush (DOT 4 LV), coolant drain & vacuum fill, or AWD differential & transfer case fluid service.',
  },
];

/** BMW / European Coding Real Toggle Catalog (/bmw-euro) */
export const BMW_CODING_GENERATIONS = [
  {
    id: 'newer-g-series',
    title: 'Newer BMW Platforms (G30 5-Series, G20 3-Series, G01 X3, G05 X5)',
    subtitle: 'Modern BimmerCode / BimmerLink digital unlocks · Zero parts cost',
    features: [
      {
        id: 'asd-off',
        name: 'Active Sound Design (ASD) Off',
        detail: 'Disable fake cabin speaker engine noise for crisp, authentic exhaust & stereo sound.',
      },
      {
        id: 'idrive-disclaimer',
        name: 'iDrive Legal Disclaimer Off',
        detail: 'Remove the startup & backup camera warning popups for an instant clean boot.',
      },
      {
        id: 'start-stop-memory',
        name: 'Auto Start-Stop Memory / Default Off',
        detail: 'Remember your last Auto Start-Stop setting so you stop pressing the button every drive.',
      },
      {
        id: 'auto-fold-mirrors',
        name: 'Auto-Fold Mirrors on Lock',
        detail: 'Instantly fold side mirrors on single key-fob or Comfort Access touch lock.',
      },
      {
        id: 'sport-plus',
        name: 'Sport+ Driving Mode & Display Unlock',
        detail: 'Enable Sport+ throttle/shift mapping and Sport Displays where factory-supported.',
      },
      {
        id: 'tire-temp-psi',
        name: 'Tire Temperature + Live PSI Readout',
        detail: 'Add real-time tire temperature alongside PSI on your iDrive TPMS screen.',
      },
      {
        id: 'fob-trunk-close',
        name: 'One-Touch Key Fob Trunk Close',
        detail: 'Close the power tailgate directly from your key fob or interior switch without holding.',
      },
      {
        id: 'g-battery-reg',
        name: 'AGM Battery Registration ($85 w/ Install)',
        detail: 'Properly reset IBS charging curve so your new BMW AGM battery lasts full lifespan.',
      },
    ],
  },
  {
    id: 'older-e-f-series',
    title: 'Classic & F-Chassis BMW (E90, E60, F10, F30) + VW / Audi Basics',
    subtitle: 'Enthusiast daily-driver upgrades & nuisance warning fixes',
    features: [
      {
        id: 'digital-speedo',
        name: 'Digital Speedometer in Cluster',
        detail: 'Enable true digital MPH display right inside the center gauge screen.',
      },
      {
        id: 'fob-windows',
        name: 'Key-Fob Windows & Sunroof Control',
        detail: 'Roll all windows and sunroof down or up remotely on hot Illinois summer days.',
      },
      {
        id: 'halo-drl',
        name: 'Halo / Angel Eye DRL Brightness',
        detail: 'Boost daytime running halo intensity for a sharp OEM+ front signature.',
      },
      {
        id: 'seatbelt-chime',
        name: 'Seatbelt Chime Mute (Driveway / Track)',
        detail: 'Silence repetitive startup gong while keeping all safety restraint systems active.',
      },
      {
        id: 'led-bulb-check',
        name: 'LED Bulb-Check Warning & Flicker Fix',
        detail: 'Disable cold/warm bulb checks after upgrading to clean LED fogs, turns, or reverse lights.',
      },
      {
        id: 'vw-audi-basics',
        name: 'VW / Audi Basics (Needle Sweep & Comfort Windows)',
        detail: 'Gauge staging needle sweep, key-fob windows, soundaktor mute & service resets on MQB/MLB.',
      },
    ],
  },
] as const;

/** Editable Paid Digital DIY Guides Storefront (/guides) */
export interface DigitalGuideItem {
  id: string;
  title: string;
  platform: string;
  price: number;
  pagesLabel: string;
  sources: string[];
  description: string;
  highlights: string[];
  /** Paste your Stripe Payment Link, Gumroad, or Lemon Squeezy URL here when ready */
  checkoutUrl: string;
}

export const DIGITAL_GUIDES: DigitalGuideItem[] = [
  {
    id: 'chrysler-300-suspension',
    title: '2014 Chrysler 300 3.6L Front Suspension & Torque Checklist',
    platform: 'LX Platform · 2011–2023 Chrysler 300 / Charger',
    price: 9,
    pagesLabel: '14-Page PDF + Printable Torque Sheet',
    sources: ['OEM LX Factory Service Specs', 'NHTSA Recalls & TSBs', 'ASE Suspension Standards'],
    description:
      'Step-by-step driveway inspection, control arm / tension strut diagnosis, and exact fastener torque sequence—built straight from our ChiBori Garage Ep. 1 revival workflow.',
    highlights: [
      'Exact ft-lb torque chart for control arms, strut mounts, tie rods & wheel lugs',
      'Known Pentastar 3.6L & LX front-end clunk wear points + NHTSA TSB references',
      'Rust-belt bolt extraction prep list & tool sizing sheet',
    ],
    checkoutUrl: '',
  },
  {
    id: 'bmw-g30-540i-playbook',
    title: 'BMW G30 540i xDrive Maintenance & Fluid Playbook',
    platform: 'BMW G30 · B58 3.0L Turbo (2017–2023)',
    price: 15,
    pagesLabel: '22-Page PDF + Interval Tracker',
    sources: ['BMW OEM Fluid & Torque Specs', 'ZF 8HP Service Guidelines', 'NHTSA / SIB Bulletins'],
    description:
      'The complete DIY & informed-owner playbook for keeping a B58 G30 running past 150k miles—real intervals, oil/coolant specs, ZF transmission & xDrive fluids, and BimmerCode essentials.',
    highlights: [
      'Real-world 5k oil, 50k ZF 8HP & xDrive diff/transfer case schedules (vs. "lifetime" claims)',
      'Exact OEM part numbers (FCP Euro friendly), drain/fill capacities & torque specs',
      'Cooling system & oil filter housing watch-items + AGM battery registration checklist',
    ],
    checkoutUrl: '',
  },
  {
    id: 'rust-belt-brake-checklist',
    title: 'NW Chicagoland Rust-Belt Brake Job & Slide-Pin Checklist',
    platform: 'Universal Domestic, Asian & European Disc Brakes',
    price: 7,
    pagesLabel: '10-Page PDF + Shop Torque Log',
    sources: ['ASE A5 Brake Standards', 'OEM Brake Hardware Guidelines', 'SAE Brake Fluid Specs'],
    description:
      'Avoid squeaks, seized slide pins, and warped rotors after Midwest winters with the exact hub-prep, silicone grease, and split-beam torque workflow we use in every driveway.',
    highlights: [
      'Hub face rust cleanup & rotor runout prevention steps',
      'Electronic Parking Brake (EPB) safe service-mode guide',
      'Printable torque verification & bedding-in log for your glovebox',
    ],
    checkoutUrl: '',
  },
  {
    id: 'used-car-diy-scorecard',
    title: 'Used-Car Driveway Pre-Purchase Inspection Scorecard (DIY Edition)',
    platform: 'Any Used Vehicle · Private Party or Dealer Lot',
    price: 5,
    pagesLabel: '8-Page Printable PDF Checklist',
    sources: ['NHTSA VIN Recall & Complaint Data', 'ASE Inspection Framework'],
    description:
      'Don’t buy someone else’s headache. Bring this 45-point visual, fluid, tire, brake, and OBD-II readiness scorecard to spot hidden repairs and negotiate thousands off the asking price.',
    highlights: [
      'Cold-start & test-drive red-flag matrix',
      'OBD-II monitor readiness check to catch recently cleared check-engine lights',
      'Step-by-step NHTSA recall & flood/rust-belt frame inspection checklist',
    ],
    checkoutUrl: '',
  },
];

export interface BundleDefinition {
  id: BundleId;
  name: string;
  tagline: string;
  badge: string;
  badgeStyle: 'crimson' | 'blue' | 'emerald';
  priceDisplay: string;
  regularPrice: number;
  bundlePrice: number;
  savingsNote: string;
  includedItems: string[];
  bonusCallout?: string;
}

export const BUNDLES: BundleDefinition[] = [
  {
    id: 'driveway-refresh',
    name: 'The Driveway Refresh',
    tagline: 'Oil & Filter + Cabin/Engine Air Filter + Fluid & Tire Check',
    badge: 'Most Popular',
    badgeStyle: 'blue',
    priceDisplay: '$100',
    regularPrice: 110,
    bundlePrice: 100,
    savingsNote: 'Saves $10 · Flat Labor',
    includedItems: [
      'Standard Oil & Filter Change ($75 value)',
      'Cabin or Engine Air Filter Add-On ($25 bundled vs. $35)',
      'Complimentary Under-Hood Fluid & Tire Pressure Check',
      'Maintenance Light Reset & Drain Plug Torque Check',
    ],
  },
  {
    id: 'full-stopping-power',
    name: 'Full Stopping Power (4-Wheel Brakes)',
    tagline: 'Front & Rear Pads + Rotors · Limited-Time $400 Special (Reg. $450)',
    badge: 'Limited-Time · Save $50',
    badgeStyle: 'crimson',
    priceDisplay: '$400',
    regularPrice: 450,
    bundlePrice: 400,
    savingsNote: 'Discounted from $450 · Limited Time',
    includedItems: [
      'Front & Rear Brake Pads & Rotors Labor ($400 vs. $450 reg. + parts)',
      'Caliper Slide Pin Cleaning, Wire-Brushing & Lubrication',
      'Hub Face Prep & Split-Beam Lug Torque Verification',
      'Unlock +$65 Oil Change While on Jack Stands (Save $10 more)',
    ],
    bonusCallout: '+ Add Oil Change While on Jack Stands for $65 (Save $10)',
  },
  {
    id: 'used-car-confidence',
    name: 'Used-Car Buyer / Seller Confidence Pack',
    tagline: 'Buyer Pre-Purchase OR Seller Inspection-Ready PDF Report + Launch Scan',
    badge: 'Buyer or Seller · $110',
    badgeStyle: 'emerald',
    priceDisplay: '$110',
    regularPrice: 175,
    bundlePrice: 110,
    savingsNote: 'Includes Scan + Stamped PDF',
    includedItems: [
      'Full Underbody, Suspension, Brake, Tire & Fluid Inspection ($110)',
      'Launch X431 PROS ELITE Multi-Module Scan + Battery Test Included',
      'Buyers: Negotiation Report + $25 Credit Toward 1st Service',
      'Sellers: Stamped Chibori PDF Scorecard for Craigslist / AutoTrader',
    ],
  },
];

export const SECOND_VEHICLE_JOBS = [
  {
    id: 'oil-change' as const,
    label: 'Oil & Filter Change',
    regularPrice: 75,
    discountedPrice: 60,
    hours: 0.9,
  },
  {
    id: 'battery' as const,
    label: 'Battery Replacement',
    regularPrice: 65,
    discountedPrice: 50,
    hours: 0.5,
  },
  {
    id: 'obd-scan' as const,
    label: 'OBD-II Diagnostic Scan',
    regularPrice: 65,
    discountedPrice: 50,
    hours: 0.5,
  },
  {
    id: 'brakes-axle' as const,
    label: '1-Axle Brake Pads & Rotors',
    regularPrice: 210,
    discountedPrice: 195,
    hours: 1.8,
  },
];

export const TIME_WINDOWS: {
  id: TimeWindowId;
  title: string;
  schedule: string;
  badge: string;
  description: string;
}[] = [
  {
    id: 'weekend',
    title: 'Prime Weekend',
    schedule: 'Sat 9:00 AM – 5:00 PM / Sun 9:00 AM – 5:00 PM',
    badge: 'Most Popular · Open Both Days',
    description:
      'Skip taking PTO. We service your car right at home while 4 out of 5 local shops are closed.',
  },
  {
    id: 'weekday',
    title: 'Weekday Standard',
    schedule: 'Mon – Fri 9:00 AM – 5:00 PM',
    badge: 'Work-From-Home Favorite',
    description:
      'Stay in your meetings or enjoy your day off while we handle everything quietly in the driveway.',
  },
  {
    id: 'evening',
    title: 'Weekday Evening Quick-Job',
    schedule: 'Mon – Fri 5:00 PM – 7:00 PM (By Appointment)',
    badge: 'Oil · Battery · Scan · Filters',
    description:
      'After-work quick appointments for oil changes, batteries, filters, and OBD-II scans.',
  },
];

export interface SavingsComparisonItem {
  id: string;
  label: string;
  serviceId: ServiceId;
  brakeVariant?: 'all4';
  chiboriLabor: number;
  regularPrice?: number;
  shopLow: number;
  shopHigh: number;
  dealerAvg: number;
  shopHoursLost: string;
  note: string;
}

export const SAVINGS_COMPARISONS: SavingsComparisonItem[] = [
  {
    id: '4-wheel-brakes',
    label: '4-Wheel Brakes (Labor)',
    serviceId: 'brakes',
    brakeVariant: 'all4',
    chiboriLabor: 400,
    regularPrice: 450,
    shopLow: 620,
    shopHigh: 760,
    dealerAvg: 940,
    shopHoursLost: '4–5 hrs',
    note: 'Limited-time $400 all-4 labor (reg. $450) — plus save 30–60% more with $0 parts markup.',
  },
  {
    id: 'oil-change',
    label: 'Oil & Filter Change',
    serviceId: 'oil-change',
    chiboriLabor: 75,
    shopLow: 115,
    shopHigh: 155,
    dealerAvg: 215,
    shopHoursLost: '2–3 hrs',
    note: 'Includes torque-verified drain plug & zero aggressive quick-lube upsells.',
  },
  {
    id: 'battery',
    label: 'Battery Replacement',
    serviceId: 'battery',
    chiboriLabor: 65,
    shopLow: 135,
    shopHigh: 210,
    dealerAvg: 295,
    shopHoursLost: '2–3 hrs',
    note: 'BMW / European registration is just $85 flat vs. $250–$400+ at dealers.',
  },
  {
    id: 'obd-scan',
    label: 'Diagnostic Scan',
    serviceId: 'obd-scan',
    chiboriLabor: 65,
    shopLow: 129,
    shopHigh: 175,
    dealerAvg: 219,
    shopHoursLost: '3–4 hrs',
    note: 'Launch X431 PROS ELITE multi-module scan — and $25 credits toward repair.',
  },
];

export const FEATURED_BUILDS = [
  {
    id: 'bmw-540i',
    title: '2021 BMW 540i G30 B58',
    subtitle: 'Shop Flagship · Coding, Maintenance & OEM+ Precision',
    tag: 'BMW B58 Platform',
    image: '/assets/bmw-540i-chicago.jpg',
    href: 'https://www.youtube.com/@ChiBoriGarage',
    cta: 'Watch on ChiBori Garage',
  },
  {
    id: 'chrysler-300',
    title: '2014 Chrysler 300 Revival',
    subtitle: 'Ep. 1 — Will It Start After Sitting for 4 Years?',
    tag: 'Now Streaming · Ep. 1',
    image: '/assets/chrysler-300-revival.jpg',
    href: 'https://youtu.be/Y-foUNP7P0Q',
    cta: 'Watch Episode 1',
  },
  {
    id: 'driveway-maintenance',
    title: 'Driveway Client Maintenance',
    subtitle: 'Torque-Verified Brakes, Fluid Service & Launch X431 Scans',
    tag: 'Real Client Driveway Work',
    image: '/assets/driveway-brake-torque.jpg',
    href: 'https://www.youtube.com/@ChiBoriGarage',
    cta: 'Explore Channel',
  },
];

export const TRUSTED_TOOLS = [
  {
    name: 'Launch X431 PROS ELITE',
    category: 'Bi-Directional Diagnostics',
    why: 'Dealership-level multi-module scanning, BMW battery registration, and live sensor telemetry.',
    url: 'https://www.amazon.com/s?k=Launch+X431+PROS+ELITE',
  },
  {
    name: 'Precision Split-Beam Torque Wrench',
    category: 'Torque Verification',
    why: 'Every lug nut, caliper bracket bolt, and drain plug torqued to factory spec—never guessed.',
    url: 'https://www.amazon.com/s?k=split+beam+torque+wrench+1%2F2',
  },
  {
    name: 'BimmerCode / BimmerLink OBD Adapter',
    category: 'BMW & Euro Coding',
    why: 'Clean module coding, service interval resets, and BMW AGM battery registration.',
    url: 'https://www.amazon.com/s?k=OBDLink+CX+BimmerCode',
  },
  {
    name: 'Silicone Caliper Slide Pin Grease',
    category: 'Brake Longevity',
    why: 'High-temp dielectric brake lube that keeps NW Chicagoland salt from seizing slide pins.',
    url: 'https://www.amazon.com/s?k=Sil-Glyde+brake+lubricant',
  },
];

export interface CompletedJobRecord {
  id: string;
  vehicle: string;
  engineSpec: string;
  tag: string;
  workPerformed: string[];
  highlight: string;
}

export const RECENT_COMPLETED_JOBS: CompletedJobRecord[] = [
  {
    id: 'job-crosstour',
    vehicle: '2013 Honda Crosstour',
    engineSpec: '2.4L I4 · Driveway Maintenance',
    tag: 'Completed Job',
    workPerformed: [
      'Full synthetic oil & OEM-spec filter change',
      'Cabin air filter replacement & housing check',
      'Honda Maintenance Minder reset & leak inspection',
    ],
    highlight: 'Drain plug split-beam torque verified · Written service record provided.',
  },
  {
    id: 'job-stinger',
    vehicle: '2022 Kia Stinger GT-Line AWD',
    engineSpec: '2.5L Turbo · Driveway Maintenance',
    tag: 'Completed Job',
    workPerformed: [
      'Full synthetic 2.5T oil & filter service',
      'Drain plug torque & undertray fastener check',
      'Service interval reset & under-hood fluid check',
    ],
    highlight: 'Clean drip-free driveway mat setup · Zero shop waiting room hours.',
  },
];

export const FAQS = [
  {
    id: 'own-parts',
    question: 'Can I bring my own oil or brake parts?',
    answer:
      `Yes — 100%. Customer-supplied parts are always welcome with zero surcharge or attitude. Just verify fitment for your exact year, make, model, and trim (we are happy to double-check part numbers by text before your appointment). Customer-supplied parts carry labor-only workmanship coverage (${WARRANTY_MONTHS} mo / ${WARRANTY_MILES.toLocaleString()} mi); Chibori-sourced parts are billed at exact receipt cost ($0 markup) and carry full manufacturer/store warranty.`,
  },
  {
    id: 'rusted-bolts',
    question: 'What if my bolts or rotors are rusted or seized?',
    answer:
      'This is Illinois — road salt happens, and we come prepared with induction heat, heavy-duty penetrants, and extraction tools. Minor rust cleanup and hub prep are already included in our flat brake rate. If a severely seized caliper bracket, broken bleeder, or damaged stud requires extra labor or replacement hardware, we stop, photograph it, show you in person, and get your approval before a single dollar of extra work.',
  },
  {
    id: 'weekends',
    question: 'Do you work on weekends?',
    answer:
      'Yes! Saturday and Sunday 9:00 AM – 5:00 PM are our flagship service days—built specifically for drivers who cannot afford to lose a workday when 4 out of 5 traditional local shops are closed. We are also open Monday–Friday 9:00 AM – 5:00 PM, plus 5:00 PM – 7:00 PM weekday evening appointments for quick jobs like oil changes, batteries, filters, and diagnostic scans.',
  },
  {
    id: 'driveway-needs',
    question: 'What do you need at my driveway?',
    answer:
      'Just a reasonably flat, paved driveway or private parking space off live traffic lanes with enough clearance to safely position jack stands. We bring our own cordless tools, hydraulic jacks, protective drip mats, fluids recovery containers, and Launch X431 diagnostic tablet—no electrical outlet or water hookup needed.',
  },
  {
    id: 'payment',
    question: 'How do I pay — and how does the booking deposit work?',
    answer:
      `Appointments can be locked in with a $${BOOKING_DEPOSIT} booking deposit that is credited 100% straight toward your final bill (free reschedule with 24+ hours' notice). Remaining labor is paid only once the job is complete and torque-verified via Square Tap-to-Pay (Apple Pay, Google Pay, contactless card), Zelle, or Cash.`,
  },
];

export function isEuroMake(make: string): boolean {
  const normalized = make.trim().toLowerCase();
  if (!normalized) return false;
  return EURO_MAKES.some((euro) => {
    const e = euro.toLowerCase();
    return (
      normalized === e ||
      normalized.includes(e) ||
      (e === 'mercedes-benz' && normalized.includes('mercedes'))
    );
  });
}

export function calculateQuote(state: QuoteState): QuoteTotals {
  const lineItems: QuoteLineItem[] = [];
  let subtotal = 0;
  let savingsTotal = 0;
  let estimatedHours = 0;
  let hasCustomQuote = false;

  const has = (id: ServiceId) => state.selectedServices.includes(id);

  const qualifiesDrivewayRefresh = has('oil-change') && has('air-filter');
  const hasRepairForScanCredit =
    has('oil-change') ||
    has('air-filter') ||
    has('battery') ||
    has('brakes') ||
    state.selectedAddons.length > 0;

  if (has('obd-scan')) {
    lineItems.push({
      id: 'obd-scan',
      label: 'Mobile Callout / OBD-II Diagnostic Scan',
      detail: 'Launch X431 PROS ELITE multi-module scan & live-data readout',
      amount: 65,
    });
    subtotal += 65;
    estimatedHours += 0.5;
  }

  if (has('oil-change')) {
    lineItems.push({
      id: 'oil-change',
      label: 'Standard Oil & Filter Change (Labor)',
      detail: 'Drain & refill, new filter, drain plug torque check, reset',
      amount: 75,
    });
    subtotal += 75;
    estimatedHours += 1.0;
  }

  if (has('air-filter')) {
    if (qualifiesDrivewayRefresh) {
      lineItems.push({
        id: 'air-filter',
        label: 'Cabin / Engine Air Filter (Driveway Refresh Bundle)',
        detail: '$25 bundled rate (vs. $35 separately) + fluid & tire check',
        amount: 25,
      });
      subtotal += 25;
      savingsTotal += 10;
    } else {
      lineItems.push({
        id: 'air-filter',
        label: 'Cabin / Engine Air Filter Add-On (Labor)',
        detail: 'Quick driveway filter swap — saves $60+ vs. quick-lube',
        amount: 35,
      });
      subtotal += 35;
    }
    estimatedHours += 0.35;
  }

  if (has('battery')) {
    const isEuroReg = state.batteryVariant === 'euro-reg';
    const price = isEuroReg ? BMW_CODING_PACKAGE.batteryRegPrice : 65;
    lineItems.push({
      id: 'battery',
      label: isEuroReg
        ? 'Battery Replacement + BMW/Euro Registration'
        : 'Battery Replacement (Labor)',
      detail: isEuroReg
        ? 'Install, terminal clean, charging check & module registration'
        : 'Old removal, terminal clean, install & charging check',
      amount: price,
    });
    subtotal += price;
    estimatedHours += 0.5;
  }

  if (has('ppi-inspection')) {
    const isSeller = state.inspectionVariant === 'seller';
    lineItems.push({
      id: 'ppi-inspection',
      label: isSeller
        ? 'Used-Car Seller Inspection-Ready Report'
        : 'Pre-Purchase / Suspension Inspection (Buyer)',
      detail: isSeller
        ? 'Stamped Chibori PDF scorecard + Launch X431 scan & battery test for listings'
        : 'Underbody, suspension, brakes, fluids, Launch X431 scan + $25 service credit',
      amount: 110,
    });
    subtotal += 110;
    estimatedHours += 1.0;
  }

  if (has('brakes')) {
    const isAll4 = state.brakeVariant === 'all4';
    const price = isAll4 ? 400 : 210;
    const axleLabel =
      state.brakeVariant === 'front'
        ? 'Front Axle'
        : state.brakeVariant === 'rear'
          ? 'Rear Axle'
          : 'All 4 Wheels (Limited-Time: Reg. $450)';
    lineItems.push({
      id: 'brakes',
      label: `Brake Pads & Rotors — ${axleLabel}`,
      detail: isAll4
        ? 'Limited-time $50 off (reg. $450) · Slide pin lube & torque-verified'
        : 'Pads & rotors, slide pin lube, hardware check, torque-verified',
      amount: price,
    });
    subtotal += price;
    estimatedHours += isAll4 ? 3.5 : 2.0;
    if (isAll4) {
      savingsTotal += 50;
    }

    if (isAll4 && state.jackStandOilAddon && !has('oil-change')) {
      lineItems.push({
        id: 'jack-stand-oil',
        label: 'Oil & Filter Change (Jack-Stand Bundle Upsell)',
        detail: 'Added while on jack stands — $65 instead of $75',
        amount: 65,
      });
      subtotal += 65;
      savingsTotal += 10;
      estimatedHours += 0.75;
    }
  }

  if (has('euro-specialty')) {
    if (state.euroTierVariant === 'coding-package') {
      hasCustomQuote = true;
      lineItems.push({
        id: 'euro-specialty',
        label: `BMW / European Coding Package (${BMW_CODING_PACKAGE.priceRangeDisplay})`,
        detail: 'Zero parts cost · BimmerCode/BimmerLink unlocks (est. base $85)',
        amount: BMW_CODING_PACKAGE.defaultQuotePrice,
      });
      subtotal += BMW_CODING_PACKAGE.defaultQuotePrice;
      estimatedHours += 0.6;
    } else {
      const tierAmount = state.euroTierVariant === 'tier-25' ? 25 : 15;
      lineItems.push({
        id: 'euro-specialty',
        label: `BMW / European Specialty Tier (+$${tierAmount})`,
        detail: 'Euro-specific tooling, fastener spec & service reset coverage',
        amount: tierAmount,
      });
      subtotal += tierAmount;
      estimatedHours += 0.25;
    }
  }

  // Quick On-Site Add-Ons
  for (const addonId of state.selectedAddons) {
    const addon = QUICK_ADDONS.find((a) => a.id === addonId);
    if (!addon) continue;
    lineItems.push({
      id: `addon-${addon.id}`,
      label: addon.name,
      detail: `${addon.priceDisplay} · ${addon.partsNote}`,
      amount: addon.estimateAmount,
    });
    subtotal += addon.estimateAmount;
    estimatedHours += addon.hours;
    if (addon.isRange) {
      hasCustomQuote = true;
    }
  }

  // Second vehicle household saver (-$15 off 2nd vehicle labor)
  if (state.secondVehicle.enabled) {
    const job =
      SECOND_VEHICLE_JOBS.find((j) => j.id === state.secondVehicle.serviceId) ??
      SECOND_VEHICLE_JOBS[0];
    const vehName = state.secondVehicle.label.trim() || '2nd Household Vehicle';
    lineItems.push({
      id: 'second-vehicle',
      label: `2nd Vehicle: ${job.label}`,
      detail: `${vehName} · Multi-Car Household Saver (-$15 applied)`,
      amount: job.discountedPrice,
    });
    subtotal += job.discountedPrice;
    savingsTotal += 15;
    estimatedHours += job.hours;
  }

  // Optional Emergency / After-Hours / Holiday Surcharge
  if (state.emergencySurcharge && state.emergencySurcharge !== 'none') {
    const surcharge = EMERGENCY_SURCHARGES.find(
      (s) => s.id === state.emergencySurcharge
    );
    if (surcharge && surcharge.amount > 0) {
      lineItems.push({
        id: `surcharge-${surcharge.id}`,
        label: surcharge.label.replace(/\s*\(\+\$\d+\)$/, ''),
        detail: surcharge.description,
        amount: surcharge.amount,
      });
      subtotal += surcharge.amount;
    }
  }

  // Automatic $25 OBD-II scan credit when booked alongside a repair
  let scanCreditApplied = false;
  let creditsTotal = 0;
  if (has('obd-scan') && hasRepairForScanCredit) {
    scanCreditApplied = true;
    creditsTotal += 25;
    savingsTotal += 25;
    lineItems.push({
      id: 'scan-credit',
      label: 'OBD-II Diagnostic Repair Credit',
      detail: '$25 automatically credited toward booked repair',
      amount: -25,
      isCredit: true,
    });
  }

  const finalTotal = Math.max(0, subtotal - creditsTotal);
  const itemCount = lineItems.filter((item) => !item.isCredit).length;

  return {
    lineItems,
    subtotal,
    savingsTotal,
    finalTotal,
    estimatedHours: Number(estimatedHours.toFixed(1)),
    itemCount,
    hasCustomQuote,
    scanCreditApplied,
  };
}

export function buildQuoteSummaryText(state: QuoteState, totals: QuoteTotals): string {
  const townDisplay =
    state.vehicle.town === 'Other Nearby Town'
      ? state.vehicle.customTown.trim() || 'NW Chicagoland (Nearby)'
      : state.vehicle.town || 'NW Chicagoland';

  const vehicleParts = [
    state.vehicle.year,
    state.vehicle.make,
    state.vehicle.model,
    state.vehicle.trim,
  ]
    .map((s) => s.trim())
    .filter(Boolean)
    .join(' ');

  const windowObj =
    TIME_WINDOWS.find((w) => w.id === state.preferredWindow) ?? TIME_WINDOWS[0];

  const warrantySummary =
    state.partsPreference === 'source-oem'
      ? WORKMANSHIP_GUARANTEE.sourcedSummary
      : WORKMANSHIP_GUARANTEE.byopSummary;

  const lines = [
    'CHIBORI AUTO WORKS — INSTANT DRIVEWAY QUOTE',
    '------------------------------------------',
    `Vehicle: ${vehicleParts || 'Not specified yet'}`,
    `Town: ${townDisplay}, IL`,
    `Parts: ${
      state.partsPreference === 'customer-supplied'
        ? "I'll Supply My Own Parts ($0 Markup)"
        : 'Source OEM/Spec Parts for Me (Receipt Cost - $0 Markup)'
    }`,
    `Coverage: ${warrantySummary}`,
    '',
    'Selected Services:',
    ...(totals.lineItems.length > 0
      ? totals.lineItems.map((item) =>
          item.isCustomQuote
            ? `• ${item.label} — Custom Quote`
            : item.amount < 0
              ? `• ${item.label}: -$${Math.abs(item.amount)}`
              : `• ${item.label}: $${item.amount}`
        )
      : ['• Custom Service Inquiry (No labor items selected yet)']),
    '',
    `Estimated Flat Labor Total: $${totals.finalTotal}${
      totals.hasCustomQuote ? ' (est. range confirmed upfront)' : ''
    }${totals.savingsTotal > 0 ? ` (Includes $${totals.savingsTotal} Limited-Time / Bundle Savings)` : ''}`,
    `Preferred Window: ${windowObj.title} (${windowObj.schedule})`,
    `Deposit Policy: $${BOOKING_DEPOSIT} booking deposit credited toward final bill`,
  ];

  if (state.leadSource.trim()) {
    lines.push(`Heard About Us Via: ${state.leadSource.trim()}`);
  }
  if (state.referralCode.trim()) {
    lines.push(`Referral / Ambassador Code: ${state.referralCode.trim().toUpperCase()}`);
  }
  if (state.youtubeOptIn) {
    lines.push('ChiBori Garage YouTube Feature: YES (Opted In + Free Digital Health Summary)');
  }
  if (state.customerName.trim()) {
    lines.push(`Name: ${state.customerName.trim()}`);
  }
  if (state.customerPhone.trim()) {
    lines.push(`Callback / Text: ${state.customerPhone.trim()}`);
  }
  if (state.customerNotes.trim()) {
    lines.push(`Notes: ${state.customerNotes.trim()}`);
  }

  return lines.join('\n');
}

export async function submitQuoteToWebhook(
  state: QuoteState,
  totals: QuoteTotals
): Promise<{ mode: 'webhook' | 'local-ready'; ok: boolean; payload: Record<string, unknown> }> {
  const payload = {
    submittedAt: new Date().toISOString(),
    business: BUSINESS.name,
    websiteUrl: BUSINESS.websiteUrl,
    vehicle: state.vehicle,
    partsPreference: state.partsPreference,
    lineItems: totals.lineItems,
    finalLaborTotal: totals.finalTotal,
    savingsTotal: totals.savingsTotal,
    hasCustomQuote: totals.hasCustomQuote,
    secondVehicle: state.secondVehicle,
    emergencySurcharge: state.emergencySurcharge,
    policyAccepted: state.policyAccepted,
    leadSource: state.leadSource.trim() || null,
    referralCode: state.referralCode.trim().toUpperCase() || null,
    youtubeOptIn: state.youtubeOptIn,
    preferredWindow: state.preferredWindow,
    customer: {
      name: state.customerName.trim() || null,
      phone: state.customerPhone.trim() || null,
      notes: state.customerNotes.trim() || null,
    },
    summaryText: buildQuoteSummaryText(state, totals),
  };

  if (BUSINESS.webhookUrl) {
    try {
      const response = await fetch(BUSINESS.webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      return { mode: 'webhook', ok: response.ok, payload };
    } catch {
      return { mode: 'webhook', ok: false, payload };
    }
  }

  return { mode: 'local-ready', ok: true, payload };
}
