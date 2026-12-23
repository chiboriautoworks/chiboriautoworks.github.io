import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '..', 'dist');
const baseIndexPath = path.join(distDir, 'index.html');

const SITE_URL = 'https://www.chiboriautoworks.com';

const ROUTES = [
  {
    route: 'warranty',
    title: '3-Part Workmanship Warranty | Chibori Auto Works',
    description:
      'Clear 3-part mobile mechanic warranty: 12 months / 12,000 miles workmanship + manufacturer warranty on Chibori-sourced parts, labor-only BYOP coverage, and plain-English exclusions.',
  },
  {
    route: 'policies',
    title: 'Business & Driveway Service Policies | Chibori Auto Works',
    description:
      'Upfront policies for $25 credited booking deposits, 24-hour free reschedules, Illinois driveway safety, pause-and-approve rust repairs, emergency surcharges, and privacy.',
  },
  {
    route: 'services',
    title: 'Flat-Rate Services & Quick Driveway Add-Ons | Chibori Auto Works',
    description:
      'Full flat-rate mobile mechanic menu including $400 all-4 brake special (reg. $450), headlight restoration, engine bay detail, tire rotation, spark plugs, fluids, and priority dispatch.',
  },
  {
    route: 'bmw-euro',
    title: 'BMW & European Coding ($65–$120) + Specialty | Chibori Auto Works',
    description:
      'Mobile BMW G30/G20 & E90/E60/F10/F30 + VW/Audi BimmerCode unlocks ($65–$120 flat, zero parts cost) and $85 AGM battery registration in Northwest Chicagoland.',
  },
  {
    route: 'inspections',
    title: 'Used-Car Buyer & Seller Inspections ($110) | Chibori Auto Works',
    description:
      'Dual-sided $110 mobile vehicle inspections: Pre-Purchase Inspection for buyers (+ $25 credit) OR stamped Seller Inspection-Ready PDF scorecard for Craigslist & AutoTrader listings.',
  },
  {
    route: 'gift-cards',
    title: 'Digital Mobile Mechanic Gift Cards | Chibori Auto Works',
    description:
      'Give driveway oil changes, brakes, BMW coding, or diagnostics with a Chibori Auto Works Digital Gift Card ($50, $75, $100, $200, or custom). Never expires.',
  },
  {
    route: 'guides',
    title: 'Paid Digital DIY Guides & Torque Checklists ($5–$15) | Chibori Auto Works',
    description:
      'Downloadable $5–$15 DIY automotive PDF guides citing OEM specs, NHTSA recalls/TSBs, and ASE standards — including 2014 Chrysler 300 suspension and BMW G30 540i maintenance playbooks.',
  },
  {
    route: 'algonquin-il',
    title: 'Mobile Mechanic in Algonquin, IL | Chibori Auto Works',
    description:
      'Flat-rate mobile mechanic in Algonquin, IL (60102). Driveway oil changes, $400 all-4 wheel brake special, Launch X431 diagnostics & BMW specialty. Open Sat & Sun 9–5.',
  },
  {
    route: 'barrington-il',
    title: 'Mobile Mechanic in Barrington, IL | Chibori Auto Works',
    description:
      'Dealer-grade mobile mechanic & BMW/European coding specialist in Barrington, IL (60010, 60011). Zero parts markup, split-beam torque verification, open weekends.',
  },
  {
    route: 'carpentersville-il',
    title: 'Mobile Mechanic in Carpentersville, IL | Chibori Auto Works',
    description:
      'Upfront flat-rate mobile mechanic in Carpentersville, IL (60110). Oil changes, brakes, batteries, and Launch X431 OBD-II scans right in your driveway 7 days a week.',
  },
  {
    route: 'crystal-lake-il',
    title: 'Mobile Mechanic in Crystal Lake, IL | Chibori Auto Works',
    description:
      'Flat-rate mobile driveway mechanic in Crystal Lake, IL (60012, 60014, 60039). 4-wheel brakes ($400 limited time), inspections, and weekend driveway service.',
  },
  {
    route: 'elgin-il',
    title: 'Mobile Mechanic in Elgin, IL | Chibori Auto Works',
    description:
      'Transparent flat-rate mobile auto repair in Elgin, IL (60120–60124). Zero shop fees, zero parts markup, torque-verified brakes, diagnostics & open Sat–Sun 9–5.',
  },
  {
    route: 'huntley-il',
    title: 'Mobile Mechanic in Huntley, IL | Chibori Auto Works',
    description:
      'Mobile driveway mechanic in Huntley, IL (60142). Multi-car household savings (-$15 off 2nd car), oil changes, brakes, battery replacement & open weekends.',
  },
  {
    route: 'lake-in-the-hills-il',
    title: 'Mobile Mechanic in Lake in the Hills, IL | Chibori Auto Works',
    description:
      'Flat-rate mobile mechanic in Lake in the Hills, IL (60156). Driveway brakes, oil changes, seller inspection PDF reports & Launch X431 diagnostics 7 days a week.',
  },
  {
    route: 'south-barrington-il',
    title: 'Mobile Mechanic in South Barrington, IL | Chibori Auto Works',
    description:
      'White-glove mobile mechanic & BMW/European coding in South Barrington, IL (60010). OEM parts at exact receipt cost ($0 markup), battery registration & weekend slots.',
  },
];

function escapeAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildRouteHtml(baseHtml, { route, title, description }) {
  const canonicalUrl = `${SITE_URL}/${route}/`;
  const safeTitle = escapeAttr(title);
  const safeDesc = escapeAttr(description);

  return baseHtml
    .replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );
}

if (!fs.existsSync(baseIndexPath)) {
  console.error('dist/index.html not found — run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseIndexPath, 'utf8');

for (const entry of ROUTES) {
  const routeDir = path.join(distDir, entry.route);
  fs.mkdirSync(routeDir, { recursive: true });
  const html = buildRouteHtml(baseHtml, entry);
  fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
}

// GitHub Pages SPA fallback for any unmatched deep links
fs.writeFileSync(path.join(distDir, '404.html'), baseHtml, 'utf8');

console.log(`Generated ${ROUTES.length} static SEO routes + dist/404.html.`);
