import type {
  BundleId,
  QuoteLineItem,
  QuoteState,
  QuoteTotals,
  ServiceId,
  TimeWindowId,
} from '../types/quote';

/**
 * EDITABLE CONSTANTS — UPDATE ONCE HERE TO REFLECT SITEWIDE
 */

/**
 * Paste your verified Google Business Profile review link here once ready
 * (e.g. 'https://g.page/r/YOUR_PROFILE_CODE/review').
 * Wired to both the Recent Completed Jobs review card CTA and the Footer link.
 */
export const GOOGLE_REVIEW_URL = 'https://g.page/r/CUK7V8iknteYEBM/review';

/**
 * Editable Workmanship Guarantee copy displayed in the Hero trust bar,
 * Service/Pricing sections, and Live Quote Drawer / Build Sheet.
 */
export const WORKMANSHIP_GUARANTEE = {
  badge: 'Workmanship Guarantee',
  shortNote: 'Written service records & split-beam torque verification',
  fullText:
    'Workmanship Guarantee — transparent flat-rate labor, backed by clear written service records. Customer-supplied parts carry labor-only coverage; Chibori-sourced parts carry manufacturer warranty.',
} as const;

export const LEAD_SOURCE_OPTIONS = [
  'Google Search / Maps',
  'Friend / Referral',
  'YouTube (ChiBori Garage)',
  'Car Forum',
  'Other',
] as const;

/**
 * CHIBORI AUTO WORKS — CENTRAL CONFIGURATION
 * Update any price, bundle, service town, video link, affiliate link, or webhook URL here.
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
  // Optional: set a Formspree, Make.com, n8n, or Zapier webhook URL here for secondary CRM sync
  webhookUrl: '',
  payments: ['Square Tap-to-Pay', 'Zelle', 'Cash'],
} as const;

export const OFFICIAL_TOWNS = [
  {
    name: 'Algonquin',
    state: 'IL',
    zips: ['60102'],
    driveNote: 'Core dispatch zone · Same-week & weekend slots open',
  },
  {
    name: 'Barrington',
    state: 'IL',
    zips: ['60010', '60011'],
    driveNote: 'BMW & European driveway specialty popular here · Weekend slots open',
  },
  {
    name: 'Carpentersville',
    state: 'IL',
    zips: ['60110'],
    driveNote: 'Fast mobile arrival · Evening quick-job & weekend slots open',
  },
  {
    name: 'Crystal Lake',
    state: 'IL',
    zips: ['60012', '60014', '60039'],
    driveNote: 'Core dispatch zone · Full brake & oil driveway service available',
  },
  {
    name: 'Elgin',
    state: 'IL',
    zips: ['60120', '60121', '60123', '60124'],
    driveNote: 'Zero callout markup · Diagnostics & multi-car visits available',
  },
  {
    name: 'Huntley',
    state: 'IL',
    zips: ['60142'],
    driveNote: 'Popular for 2-car household visits · Weekend slots open',
  },
  {
    name: 'Lake in the Hills',
    state: 'IL',
    zips: ['60156'],
    driveNote: 'Core dispatch zone · Fast driveway response 7 days a week',
  },
  {
    name: 'South Barrington',
    state: 'IL',
    zips: ['60010'],
    driveNote: 'BMW / Euro battery registration & torque-verified brake service',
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
    name: 'Pre-Purchase / Suspension Inspection',
    shortName: 'Pre-Purchase Inspection',
    basePrice: 110,
    priceDisplay: '$110',
    partsNote: 'Flat rate',
    durationLabel: '1.0 hr',
    hours: 1.0,
    description:
      'Before you buy a used car or chase a clunk: full underbody/suspension check, brake & tire wear, fluid condition, and full Launch X431 OBD-II scan.',
    highlights: [
      'Full Launch X431 multi-module scan included',
      'Brake pad, rotor & suspension joint check',
      '$25 credit toward your first maintenance visit',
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
    shortName: 'BMW / Euro Specialty',
    basePrice: 15,
    priceDisplay: '+$15–$25 / Custom',
    partsNote: 'Euro tier & BimmerCode',
    durationLabel: '0.5 hr',
    hours: 0.5,
    description:
      '+$15–$25 specialty tier on standard European maintenance (BMW, Audi, Mercedes, Porsche, VW), or custom quote for BimmerCode / BimmerLink coding & advanced diagnostics.',
    highlights: [
      'BMW G30 / B58 & Euro-platform experience',
      'BimmerCode & BimmerLink coding available',
      'Electronic parking brake & service resets',
    ],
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
    name: 'Used-Car Buyer Confidence Pack',
    tagline: 'Pre-Purchase Inspection + Full Launch X431 Scan + $25 Future Credit',
    badge: 'Smart Buyer Pick',
    badgeStyle: 'emerald',
    priceDisplay: '$110',
    regularPrice: 175,
    bundlePrice: 110,
    savingsNote: 'Includes Scan + $25 Credit',
    includedItems: [
      'Full Underbody, Suspension, Brake & Fluid Inspection ($110)',
      'Launch X431 PROS ELITE Multi-Module Scan Included',
      'Honest Repair Leverage Report Before You Negotiate',
      '$25 Credit Toward Your First Post-Purchase Maintenance Visit',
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
      'Yes — 100%. Customer-supplied parts are always welcome with zero surcharge or attitude. Just verify fitment for your exact year, make, model, and trim (we are happy to double-check part numbers by text before your appointment). Customer-supplied parts carry labor-only workmanship coverage; Chibori-sourced parts are billed at exact receipt cost ($0 markup) and carry full manufacturer warranty.',
  },
  {
    id: 'rusted-bolts',
    question: 'What if my bolts or rotors are rusted or seized?',
    answer:
      'This is Illinois — road salt happens, and we come prepared with induction heat, heavy-duty penetrants, and extraction tools. Minor rust cleanup and hub prep are already included in our flat brake rate. If a severely seized caliper bracket, broken bleeder, or damaged stud requires extra labor or replacement hardware, we stop, show you in person, and get your transparent upfront approval before doing a single dollar of extra work.',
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
      'Just a reasonably flat, paved driveway or private parking space with enough clearance to open the doors and safely position jack stands. We bring our own cordless tools, hydraulic jacks, protective drip mats, fluids recovery containers, and Launch X431 diagnostic tablet—no electrical outlet or water hookup needed. (For HOA or apartment lots, please make sure property rules allow mobile maintenance.)',
  },
  {
    id: 'payment',
    question: 'How do I pay — and do I pay upfront?',
    answer:
      'You never pay labor upfront. Once the job is complete, torque-verified, and walked through with you in your driveway, you can pay right on the spot via Square Tap-to-Pay (Apple Pay, Google Pay, contactless card), Zelle, or Cash. If we source OEM/spec parts for you in advance, we share the exact parts receipt upfront.',
  },
];

export function isEuroMake(make: string): boolean {
  const normalized = make.trim().toLowerCase();
  if (!normalized) return false;
  return EURO_MAKES.some((euro) => {
    const e = euro.toLowerCase();
    return normalized === e || normalized.includes(e) || (e === 'mercedes-benz' && normalized.includes('mercedes'));
  });
}

export function calculateQuote(state: QuoteState): QuoteTotals {
  const lineItems: QuoteLineItem[] = [];
  let subtotal = 0;
  let savingsTotal = 0;
  let estimatedHours = 0;
  let hasCustomQuote = false;

  const has = (id: ServiceId) => state.selectedServices.includes(id);

  // Check if Driveway Refresh bundle pricing applies (oil-change + air-filter)
  const qualifiesDrivewayRefresh = has('oil-change') && has('air-filter');
  const hasRepairForScanCredit =
    has('oil-change') ||
    has('air-filter') ||
    has('battery') ||
    has('brakes');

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
    const price = isEuroReg ? 85 : 65;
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
    lineItems.push({
      id: 'ppi-inspection',
      label: 'Pre-Purchase / Suspension Inspection',
      detail: 'Underbody, suspension, brakes, fluids & full Launch X431 scan',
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
    if (state.euroTierVariant === 'coding-quote') {
      hasCustomQuote = true;
      lineItems.push({
        id: 'euro-specialty',
        label: 'BMW / Euro BimmerCode & Custom Diagnostics',
        detail: 'Custom quote confirmed by Christopher before booking',
        amount: 0,
        isCustomQuote: true,
      });
      estimatedHours += 0.5;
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
      totals.hasCustomQuote ? ' + Custom Euro Coding Quote' : ''
    }${totals.savingsTotal > 0 ? ` (Includes $${totals.savingsTotal} Limited-Time / Bundle Savings)` : ''}`,
    `Preferred Window: ${windowObj.title} (${windowObj.schedule})`,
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
