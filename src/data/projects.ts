/**
 * Project content. Every fact below was taken from the public GitHub repository
 * (README, package.json, file tree, contributor list) or the live deployment.
 * Nothing here is invented: no clients, metrics or roles that are not in the source.
 */

export type Visual =
  | { kind: 'shot'; desktop: string; second?: string; mobile?: string; alt: string; note?: string }
  | { kind: 'ledger'; alt?: string }   // LocalMarket: crafted typographic visual (no public deployment)
  | { kind: 'invoice'; alt?: string }; // Projecteur LOGO intranet: crafted bilingual document (private app)

export interface Project {
  slug: string;
  index: string;
  title: string;
  kicker: string;
  year: string;
  role: string;
  type: string;
  summary: string;
  intro: string[];
  stack: string[];
  built: { title: string; text: string }[];
  facts?: { value: string; label: string }[];
  /** Long-form case study (problem → approach → architecture → challenges → outcomes). */
  story?: {
    problem: string;
    approach: string;
    solution: string;
    flow?: string[];
    roles?: { role: string; text: string }[];
    architecture: { layer: string; tech: string; text: string }[];
    challenges: { challenge: string; resolution: string }[];
    outcomes: string[];
  };
  visual: Visual;
  tone: string;        // accent colour for the case study
  live?: string;
  repos: { label: string; url: string }[];
}

const gh = (r: string) => `https://github.com/le3shiri/${r}`;

export const projects: Project[] = [
  {
    slug: 'projecteur-logo-intranet',
    index: '01',
    title: 'Projecteur LOGO Intranet',
    kicker: 'The internal platform that runs a logo-projector business, from first call to final payment',
    year: '2026',
    role: 'Solo full-stack: data model, back end, interface, deployment',
    type: 'B2B CRM + operations intranet',
    summary:
      'A Laravel 12 intranet for a Moroccan maker of LED logo projectors. It covers prospecting, orders, bilingual legal documents, agent commissions, logistics and a VIP re-order catalogue. I built it on my own, alongside the public storefront.',
    intro: [
      'Projecteur LOGO sells LED projectors that throw a brand’s logo onto pavements and shop fronts. Behind the storefront, the team needed one place to follow each order, from the first phone call through deposit, artwork proof, workshop, carrier and final payment.',
      'I designed and built the whole platform on my own: the data model, the business rules, the interface and the deployment on Hostinger. I also built the public Next.js storefront that sends leads into it.',
    ],
    stack: ['Laravel 12', 'PHP 8.2', 'MySQL 8', 'Blade', 'Tailwind CSS', 'DomPDF', 'ArPHP', 'Spatie Permission', 'Laravel Excel', 'Hostinger'],
    built: [
      { title: 'Order lifecycle', text: 'Orders move through pending, confirmed, in preparation, shipped, delivered and cancelled. The platform tracks cash and bank-transfer deposits, the remaining balance and the carrier slip for each one.' },
      { title: 'Document studio', text: 'Quotes, invoices and delivery notes with a live preview, editable line items with automatic tax totals, and toggles for every block. Arabic text is shaped correctly in the PDF (ArPHP), and amounts are written out in words.' },
      { title: 'VIP re-order catalogue', text: 'A token-protected link for customers whose first order was delivered. It runs a two-tier discount with a live countdown, lets them pick a logo for each projector, and shows a savings calculator that updates as they choose.' },
      { title: 'Agents and commissions', text: 'Commissions are calculated automatically for each closed order. Agents only see their own orders and customers, and a granular permission matrix covers every role.' },
      { title: 'CRM', text: 'Customer records with company details, full order history and archived logo artwork for fast re-orders. Lists page up to 200 rows, with search and filters.' },
      { title: 'Supplier portal', text: 'A stripped-down view for the workshop and depot. It gives direct access to the high-resolution logo file for laser engraving and the delivery slip, plus logistics statuses. It shows nothing about margins, revenue or commissions.' },
      { title: 'Prospecting dialer', text: 'Import contact files (CSV or Excel), assign them to campaigns or agents, call down the list with quick-action buttons, qualify each lead (new, interested, call back, not interested, wrong number, converted) and schedule call-backs.' },
      { title: 'Spend and profitability', text: 'Operating costs such as media buying, transport, workshop supplies, rent and salaries, each with its receipt and category, feed a net profitability figure.' },
      { title: 'Product catalogue', text: 'The six official projector models across three ranges, each with physical stock, supplier price for gross margin, the agent commission amount and a downloadable spec sheet.' },
      { title: 'Company vault and training', text: 'Central storage for legal and administrative documents and contract templates, plus a training space with sales guides, objection sheets and videos for new agents.' },
    ],
    facts: [
      { value: '11', label: 'modules in one intranet' },
      { value: '4', label: 'roles with their own views' },
      { value: '3', label: 'legal document types: quote, invoice, delivery note' },
    ],
    story: {
      problem:
        'The sales team ran on phone calls, WhatsApp and spreadsheets. Follow-ups slipped, deposits and balances were tracked by hand, invoices were typed one by one, and management had no clear view of which order sat where between the agent, the workshop, the carrier and the customer.',
      approach:
        'I mapped the real business before drawing a screen: the real order states, the real roles and the real documents Moroccan customers need. The schema came first, with orders, deposits, customers, logos, commissions and products. Every page then answers one question: who needs to see what, at which step.',
      solution:
        'One Laravel intranet that follows each order from the first call to the final payment. It generates the legal paperwork, pays agents their commission, gives the workshop exactly the file it needs to engrave, and invites delivered customers back through a private catalogue with a time-limited discount.',
      flow: ['Lead called', 'Order confirmed + 10 % deposit', 'Logo proof → lens engraved', 'Shipped with carrier slip', 'Delivered + balance collected', 'Commission paid', 'VIP re-order link'],
      roles: [
        { role: 'Super admin', text: 'Everything: finances, users, permissions and statistics.' },
        { role: 'Sales agent', text: 'Only their own customers, orders, commissions and prospect lists.' },
        { role: 'Supplier / depot', text: 'Logistics only: prepare the projector and engrave the lens. Margins and revenue stay hidden.' },
        { role: 'Media buyer', text: 'Acquisition statistics and advertising spend.' },
      ],
      architecture: [
        { layer: 'Back end', tech: 'Laravel 12 · PHP 8.2', text: 'MVC with Eloquent models for orders, customers, products, commissions, prospects and expenses. Business rules live in the back end, not in the view.' },
        { layer: 'Database', tech: 'MySQL 8', text: 'Relational schema with referential integrity and indexes for the searches the team runs every day (order code, customer name, phone, company).' },
        { layer: 'Documents', tech: 'laravel-dompdf · ArPHP', text: 'Quotes, invoices and delivery notes rendered to PDF. Arabic names and addresses are shaped with ArPHP before rendering so letters stay connected.' },
        { layer: 'Access', tech: 'spatie/laravel-permission', text: 'Four roles plus a granular permission matrix. Data is segregated so agents only query their own records.' },
        { layer: 'Imports / exports', tech: 'maatwebsite/excel', text: 'Prospect files in, financial exports out.' },
        { layer: 'Interface', tech: 'Blade · Tailwind CSS', text: 'A dark custom theme built for all-day use, with pagination from 15 to 200 rows and instant multi-field search.' },
        { layer: 'Hosting', tech: 'Hostinger · cPanel', text: 'A production deployment documented step by step in the repository.' },
      ],
      challenges: [
        { challenge: 'Arabic text broke apart in generated PDFs: DomPDF does not join Arabic letters on its own.', resolution: 'Names, companies and addresses written in Arabic pass through ArPHP’s glyph shaping before the PDF is rendered, so invoices print correctly in both scripts.' },
        { challenge: 'The workshop needs the order, but must not see margins, revenue or commissions.', resolution: 'A separate supplier portal behind its own role. It shows the HD logo file, the delivery slip and three logistics statuses, and nothing else.' },
        { challenge: 'Returning customers had to send their logo again to order a second projector.', resolution: 'Engraved logos are archived on the customer record. The VIP catalogue offers “use my current logo”, which pulls it from order history with no re-upload.' },
        { challenge: 'Moroccan legal documents need specific blocks: fiscal identifiers, deposits, the amount in words, a stamp and signature.', resolution: 'A document studio with a toggle for each block, a live preview, automatic tax totals and the total written out in French words.' },
      ],
      outcomes: [
        'One place from the first call to the final payment, replacing spreadsheets and chat threads.',
        'Legal documents generated in seconds, in French and Arabic.',
        'Each role sees exactly what it needs, and margins stay private.',
        'Delivered customers have a built-in reason and route to order a second projector.',
      ],
    },
    visual: { kind: 'invoice' },
    tone: '#ff7a2f',
    live: 'https://projecteur-logo.vercel.app',
    repos: [
      { label: 'Intranet repo', url: gh('projecteurmngmnt') },
      { label: 'Storefront repo', url: gh('projecteur-logo') },
    ],
  },
  {
    slug: 'gobo-africa',
    index: '02',
    title: 'Gobo Africa',
    kicker: 'A bilingual storefront and the CRM behind it, for a maker of light projectors',
    year: '2026',
    role: 'Full-stack: website, CRM, documentation and deployment',
    type: 'Storefront + CRM',
    summary:
      'A French and Arabic Next.js site that sells LED gobo projectors to shops, homes and factories, connected to a Laravel CRM where the team follows every order, quote and payment. Both apps live in one repository and run on one Hostinger plan.',
    intro: [
      'Gobo Africa sells projectors that throw a logo, a pattern or a safety sign onto a floor or a wall. Two very different buyers come to the same brand: factories that need safety signs and a quote, and shops, cafés and homes that want a logo in light and a price.',
      'I built the public site in Next.js and the CRM in Laravel, wrote the documentation for both, and deployed them on shared hosting. The site sends every order and quote request to the CRM, and the team edits the site’s texts and photos from the CRM, without a developer.',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Laravel 12', 'PHP 8.2', 'MySQL', 'Hostinger'],
    built: [
      { title: 'Two spaces on one site', text: 'An entry screen sends factories to a space with quote requests only and no prices, and shops and homes to a space with the catalogue and the cart. It is one code base with one mode, not two sites.' },
      { title: 'French and Arabic', text: 'Every page exists in both languages. Arabic pages start with /ar and are written right to left. The language button keeps the visitor on the same page.' },
      { title: 'Cart and cash on delivery', text: 'Each projector in the cart gets its own logo: uploaded now or sent later on WhatsApp. The server reads the prices again before it accepts an order.' },
      { title: 'Orders that are never lost', text: 'Each order is written to disk first, then sent to the CRM, and sent again until the CRM accepts it. The customer always gets a reference, even when the CRM is slow or down.' },
      { title: 'Visual editor', text: 'From the CRM, the team opens the site in an editor, clicks a text or a photo, changes it and publishes. Visitors see nothing until “Publier”.' },
      { title: 'The CRM', text: 'Orders with deposits and balances, customers, products, agent commissions, supplier orders, a prospecting dialer, expenses and a private re-order catalogue for delivered customers.' },
      { title: 'Search engines and sharing', text: 'A title, description, canonical address and language links on every page, product prices sent to Google, a sitemap with both languages, security headers and a real 404 for unknown pages.' },
      { title: 'Ask the data', text: 'A read-only connector lets an admin ask Claude questions about sales and customers, for example which cities order most, to plan ads. Access is approved in the CRM and can be cut at once.' },
    ],
    facts: [
      { value: 'FR + AR', label: 'every page, Arabic right to left' },
      { value: '2', label: 'apps in one repository: site and CRM' },
      { value: '82', label: 'automated tests on the CRM' },
    ],
    story: {
      problem:
        'One home page could not serve a factory manager looking for floor safety signs and a café owner who wants a logo at the door. Orders came in by phone and WhatsApp, the CRM sat on shared hosting that can be slow, and every change of text or photo needed a developer.',
      approach:
        'I wrote down the two buyers and what each one must never see, then the decisions that follow from them, as short decision records: two spaces on one site, orders written to disk before they are sent, and only the server talks to the CRM. The code followed those decisions.',
      solution:
        'A fast bilingual site with two spaces, a cart where each projector carries its own logo, and an order pipeline that keeps trying until the CRM has the order. Behind it, a CRM where the team follows each sale and edits the site in place.',
      flow: ['Visitor picks factory or decoration', 'Quote request or cart', 'Logo per projector', 'Order saved, then sent', 'Order in the CRM', 'Deposit and delivery', 'Balance and commission'],
      architecture: [
        { layer: 'Website', tech: 'Next.js 16 · React 19 · TypeScript', text: 'App Router pages in French and Arabic, server actions for orders and quotes, and Tailwind CSS 4. Light pictures and no video, so it stays fast on a slow phone connection.' },
        { layer: 'Order outbox', tech: 'Node · files on disk', text: 'Orders and requests are written to a folder outside the app, then sent and retried. The CRM recognises IDs it already has, so a retry never makes a duplicate.' },
        { layer: 'CRM', tech: 'Laravel 12 · PHP 8.2 · MySQL', text: 'Orders, payments, customers, products, commissions, supplier orders, prospects and site content, with roles and a permission matrix.' },
        { layer: 'Site ↔ CRM', tech: 'Server-to-server API', text: 'Only the site’s server calls the CRM, with a shared key. The browser never sees the key or the CRM address.' },
        { layer: 'Brand pack', tech: 'One folder', text: 'Texts, products, photos and brand settings live in one folder that the build copies into place.' },
        { layer: 'Hosting', tech: 'Hostinger · GitHub Actions', text: 'Both apps on one shared hosting plan. CI builds the site and runs the audit and the lint on every push.' },
      ],
      challenges: [
        { challenge: 'Shared hosting has no queue service and no Redis, and the CRM can be down for a minute. A lost order is a lost sale.', resolution: 'An outbox on disk: write first, send, retry until accepted. Both ends are idempotent, so retries are safe.' },
        { challenge: 'Factory buyers should not see shop prices, and shop buyers should not wade through industrial pages.', resolution: 'Two spaces in one code base. The factory space has no cart and no prices, only a quote form with a photo of the site.' },
        { challenge: 'Arabic is not a translation pass: layout, numbers and forms all turn right to left.', resolution: 'Every page is built for both directions from the start, and validation messages come back in the visitor’s language.' },
        { challenge: 'The team wanted to change texts and photos without waiting for a developer, but without breaking the layout.', resolution: 'A visual editor opened from the CRM with a five-minute link. Texts and photos change, the layout stays fixed, and nothing is public until it is published.' },
      ],
      outcomes: [
        'Orders and quote requests arrive in the CRM with a reference, even when the CRM was down at the time.',
        'One site serves two very different buyers in two languages.',
        'The team updates texts, photos, prices and promotions on its own.',
        'Every feature, decision and deployment step is documented in the repository.',
      ],
    },
    visual: { kind: 'shot', desktop: '/work/gobo-1.jpg', second: '/work/gobo-2.jpg', mobile: '/work/gobo-m.jpg', alt: 'Gobo Africa entry screen: a factory floor with a projected safety sign, and a Moroccan doorway with a projected pattern', note: 'On a phone, the WhatsApp button and “send my logo” stay at the bottom of every product page.' },
    tone: '#f2b234',
    repos: [],
  },
  {
    slug: 'spapos',
    index: '03',
    title: 'SpaPOS',
    kicker: 'Point of sale, bookings and reports for a beauty centre in Tangier',
    year: '2026',
    role: 'Full-stack development and deployment',
    type: 'Point of sale + back office',
    summary:
      'A Laravel point of sale and back office for Mariposa Beauty Center SPA in Tangier. Staff sign in with a PIN, sell treatments, packages and products, book appointments on a calendar, print receipts and follow the numbers. The interface is in English, Dutch and Moroccan Darija.',
    intro: [
      'A beauty centre sells two things at once: time in a treatment room and products on a shelf. The front desk needs to take a booking, ring up a sale and print a receipt in seconds, and the owner needs to know at night what came in, what went out and which treatments sell.',
      'I built the till, the booking calendar, the catalogue, stock, expenses and reports, with roles for the owner, the front desk and the admin, and deployed it on Hostinger. The screenshots here use invented demo data.',
    ],
    stack: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Blade', 'Tailwind CSS 4', 'Vite', 'Chart.js', 'FullCalendar'],
    built: [
      { title: 'Till', text: 'Treatments, packages and products on one screen, with a customer picker, a discount field and cash or card.' },
      { title: 'PIN sign-in', text: 'Staff sign in with a four-digit PIN on a keypad, fast enough for a shared front-desk screen.' },
      { title: 'Receipts and invoices', text: 'A receipt sized for a thermal printer with the spa’s logo, and printable invoices with payments against them.' },
      { title: 'Bookings', text: 'Appointments by client, treatment and time, with a month, week and day calendar and a table view with filters.' },
      { title: 'Packages and catalogue', text: 'Treatments grouped into categories and bundled into packages with their own price and duration.' },
      { title: 'Stock', text: 'Products with stock movements, manual adjustments and CSV import and export.' },
      { title: 'Customers and loyalty', text: 'Customer records with their bookings, total spent and loyalty points.' },
      { title: 'Reports', text: 'Revenue trend, best treatments, expenses, a report per front-desk employee and CSV export.' },
      { title: 'Roles', text: 'Admin, owner and receptionist, each with its own dashboard and a permission list per role.' },
      { title: 'Three languages', text: 'English, Dutch and Moroccan Darija, switched from the top bar.' },
    ],
    facts: [
      { value: '3', label: 'roles with their own dashboard' },
      { value: '3', label: 'interface languages, Darija included' },
      { value: '57', label: 'routes' },
    ],
    visual: { kind: 'shot', desktop: '/work/spapos-1.jpg', second: '/work/spapos-2.jpg', mobile: '/work/spapos-m.jpg', alt: 'SpaPOS admin dashboard with revenue, reservations and a seven-day revenue chart (demo data)', note: 'The owner checks the day’s numbers from a phone. All names and figures here are invented demo data.' },
    tone: '#e0679a',
    repos: [],
  },
  {
    slug: 'uryce',
    index: '04',
    title: 'Uryce',
    kicker: 'A management platform for car-rental agencies',
    year: '2026',
    role: 'Design and development',
    type: 'SaaS for rental agencies',
    summary:
      'Uryce gives rental agencies one place for bookings, fleet operations, the customer journey and agency performance, built to grow from one agency to several.',
    intro: [
      'Rental agencies often run on scattered spreadsheets and manual checks, and double bookings are the cost. Uryce gathers reservations, the fleet, branded agency pages and the finances into one dashboard.',
      'Each step, from the first enquiry to the keys coming back, is logged and updates what the whole team sees. Four steps carry the process: capture the request, check availability, confirm and assign the team, then close with full history.',
    ],
    stack: ['Laravel', 'PHP 8.3', 'Vite', 'JavaScript'],
    built: [
      { title: 'Fleet management', text: 'Cars, documents, photos, availability, status and maintenance tracking.' },
      { title: 'Booking engine', text: 'Conflict-free reservations, date validation and automatic status changes.' },
      { title: 'Agency site', text: 'Branded pages that show the live fleet and take booking requests online.' },
      { title: 'Financial analysis', text: 'Expenses, revenue, subscriptions and profitability tracking.' },
    ],
    visual: { kind: 'shot', desktop: '/work/uryce-1.jpg', second: '/work/uryce-2.jpg', mobile: '/work/uryce-m.jpg', alt: 'Uryce homepage with a live operations dashboard card' },
    tone: '#c9b8f5',
    live: 'https://uryce.com',
    repos: [],
  },
  {
    slug: 'localmarket',
    index: '05',
    title: 'LocalMarket',
    kicker: 'Online shop, orders, stock and checkout for a neighbourhood grocery',
    year: '2026',
    role: 'Full-stack developer',
    type: 'Retail management platform',
    summary:
      'An online shop, order desk, two-channel warehouse and barcode checkout for a neighbourhood grocery in Barcelona. Built for the Entornos de Desarrollo course and backed by 341 automated tests.',
    intro: [
      'LocalMarket is a course project for Entornos de Desarrollo (first year of DAM/DAW). The brief was a real shop’s whole operation, not a demo: web, phone and WhatsApp orders, a physical shop and an online channel that share one stock.',
      'Perishables carry batches and expiry dates. The oldest-expiring batch leaves first (FEFO), and expired batches are locked so they can’t be sold. Sensitive operations go into an audit log where each entry is chained with SHA-256 hashes, so any edit or deletion can be detected.',
    ],
    stack: ['Laravel 12', 'PHP 8.2', 'Livewire 3', 'Blade', 'Tailwind CSS 4', 'MySQL', 'SQLite', 'GitHub Actions'],
    built: [
      { title: 'Shop and orders', text: 'Search, real-time availability, cart and checkout. Customers can repeat a past order at today’s prices and follow its status live. Staff see web, phone and WhatsApp orders on one board.' },
      { title: 'Two-channel warehouse', text: 'One stock for the physical shop and one for online, with a configurable split. Stock in, waste, recounts and transfers all go through a movement ledger, which also produces reorder lists.' },
      { title: 'Checkout / POS', text: 'EAN-13 barcode scanning, items sold by unit or weight, VAT split at 4, 10 and 21 %, cash with change or card, and a printable ticket.' },
      { title: 'Reports and exports', text: 'Sales by day, week or month with net and VAT, and best-sellers with trends. Every screen exports to CSV, and every export is logged.' },
      { title: 'Tamper-evident audit log', text: 'Operations are recorded in a log chained with SHA-256 hashes, and sensitive actions are flagged.' },
      { title: 'Backups and CI', text: 'Daily compressed backups with rotation and a tested restore. GitHub Actions runs the test suite on SQLite and MariaDB.' },
    ],
    facts: [
      { value: '341', label: 'automated tests' },
      { value: '147', label: 'commits' },
      { value: 'SHA-256', label: 'chained audit log' },
    ],
    visual: { kind: 'ledger' },
    tone: '#ff7a2f',
    repos: [{ label: 'Repository', url: gh('LocalMarketManagment') }],
  },
  {
    slug: 'riskhunter',
    index: '06',
    title: 'RiskHunter',
    kicker: 'A browser game that teaches workplace risk prevention (PRL) in Spanish',
    year: '2026',
    role: 'Design and development, built to order',
    type: 'Training game',
    summary:
      'An interactive game in Spanish about Prevención de Riesgos Laborales. The player inspects an office, a factory or a building site against the clock, finds the hazards and answers a prevention question for each one.',
    intro: [
      'Training on workplace risks is often a slide deck that nobody remembers. RiskHunter turns it into an inspection: an illustrated workplace hides hazards, such as a loose cable across a walkway or a blocked fire exit, and the player has to find them before the timer runs out.',
      'Each hazard opens a short explanation and a multiple-choice question on the right preventive measure. The game was built to order, in Spanish, with a learning section and a clear notice that it does not replace the training required by Ley 31/1995.',
    ],
    stack: ['React', 'Vite', 'JavaScript', 'Tailwind CSS', 'Lucide'],
    built: [
      { title: 'Three workplaces', text: 'Office, factory and building site, each drawn as a scene with its own hazards.' },
      { title: 'Three levels', text: 'Easy, medium and hard: 5, 7 or 10 hidden hazards in 60, 90 or 120 seconds.' },
      { title: 'Scoring', text: '100 points per hazard found, 50 per correct answer and a 200-point bonus for finding them all before time runs out.' },
      { title: 'Quiz per hazard', text: 'Each hazard explains the risk and asks for the right preventive measure among four answers.' },
      { title: 'Learn and rules', text: 'A prevention section to read before playing, the full rules, and a history of past games.' },
      { title: 'One file', text: 'The whole game ships as one HTML file, with sound and a full-screen mode, so any static host can serve it.' },
    ],
    facts: [
      { value: '3', label: 'workplaces to inspect' },
      { value: '3', label: 'difficulty levels' },
      { value: '1', label: 'HTML file, no server needed' },
    ],
    visual: { kind: 'shot', desktop: '/work/riskhunter-1.jpg', second: '/work/riskhunter-2.jpg', mobile: '/work/riskhunter-m.jpg', alt: 'RiskHunter office scene with hazards to find: a loose cable, a wet floor and a blocked exit', note: 'The game works on a phone too, for a quick round between two sessions of a course.' },
    tone: '#19c6a7',
    live: 'https://riskhunter.elachiri.com',
    repos: [],
  },
  {
    slug: 'luxe-beauty-lounge',
    index: '07',
    title: 'Luxe Beauty Lounge',
    kicker: 'Website and booking flow for a spa in Tangier',
    year: '2026',
    role: 'Design and development',
    type: 'Brand website',
    summary:
      'A dark, gold-accented site for a wellness spa in Tangier: service pages, packages, booking, a gallery, a price book and an admin page.',
    intro: [
      'The spa wanted a site that feels as calm as the rooms do. The site uses arched image frames, a restrained palette and an editorial serif, with motion done in Framer Motion.',
      'Behind the brand pages are a dynamic service detail page, packages, a booking flow, a gallery, a price book, private pricing views made for Instagram, and an admin page.',
    ],
    stack: ['Next.js', 'TypeScript', 'Framer Motion', 'CSS', 'Vercel Analytics'],
    built: [
      { title: 'Service catalogue', text: 'Each treatment has its own dynamic route, plus packages and a full price book.' },
      { title: 'Booking flow', text: 'A dedicated booking page linked from every service.' },
      { title: 'Social pricing', text: 'Private menu and pricing pages formatted to be shared on Instagram.' },
    ],
    visual: { kind: 'shot', desktop: '/work/lbeauty-1.jpg', second: '/work/lbeauty-2.jpg', mobile: '/work/lbeauty-m.jpg', alt: 'Luxe Beauty Lounge homepage with three arched photographs of the spa' },
    tone: '#c9b8f5',
    live: 'https://lbeauty-lounge.vercel.app',
    repos: [{ label: 'Repository', url: gh('lbeauty_lounge') }],
  },
  {
    slug: 'la-aguja-de-oro',
    index: '08',
    title: 'La Aguja de Oro',
    kicker: 'Local SEO website for a tailoring workshop in Avilés',
    year: '2026',
    role: 'Design and development',
    type: 'Local business website',
    summary:
      'A fast, SEO-first Next.js site for a master tailor in Avilés, Asturias: service pages, a before-and-after gallery, an FAQ and a WhatsApp-first contact.',
    intro: [
      'A tailoring workshop with more than 30 years of trade lives on walk-ins and local search. The site makes one promise above the fold, which is a quote on the spot with no appointment needed, and sends every path to WhatsApp.',
      'Each service has its own static route. The sitemap, robots file, web manifest and Open Graph image are generated in code.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS 4', 'Vercel'],
    built: [
      { title: 'Service routes', text: 'A dedicated page for each alteration, generated from one data source.' },
      { title: 'Generated SEO', text: 'sitemap.ts, robots.ts, manifest.ts and a generated Open Graph image.' },
      { title: 'Before and after', text: 'A gallery section that shows the work itself.' },
    ],
    visual: { kind: 'shot', desktop: '/work/aguja-1.jpg', second: '/work/aguja-2.jpg', mobile: '/work/aguja-m.jpg', alt: 'La Aguja de Oro homepage with the tailor at work' },
    tone: '#ff7a2f',
    live: 'https://laagujadeoro.vercel.app',
    repos: [{ label: 'Repository', url: gh('laagujadeoro') }],
  },
];

/** Smaller work shown in the hover-preview index. */
export const archive = [
  ...projects.map((p) => ({ title: p.title, type: p.type, year: p.year.slice(-4), href: `/work/${p.slug}`, preview: p.visual.kind === 'shot' ? p.visual.desktop : null, art: p.visual.kind })),
  { title: 'Projecteur LOGO Storefront', type: 'Arabic RTL storefront (Next.js)', year: '2025', href: 'https://projecteur-logo.vercel.app', preview: '/work/projecteur-1.jpg', art: 'shot' },
  { title: 'iRide Morocco', type: 'Motorcycle editorial blog', year: '2026', href: 'https://ride-beige.vercel.app', preview: '/work/ride-1.jpg', art: 'shot' },
  { title: 'Fluxence / IBC', type: 'B2B marketplace dashboard', year: '2026', href: 'https://industry-business-club.vercel.app', preview: '/work/ibc-1.jpg', art: 'shot' },
  { title: 'Vintage Tanger', type: 'Café and restaurant menu', year: '2025', href: 'https://vintage-menu.vercel.app', preview: '/work/vintage-1.jpg', art: 'shot' },
  { title: 'Ladrissi Com', type: '360° virtual tours, co-built (Next.js + Supabase)', year: '2025', href: gh('visite-virtuelle'), preview: null, art: 'none' },
];

export const capabilities = [
  { name: 'PHP', group: 'back' },
  { name: 'Laravel', group: 'back' },
  { name: 'Livewire', group: 'back' },
  { name: 'Blade', group: 'back' },
  { name: 'MySQL', group: 'data' },
  { name: 'SQLite', group: 'data' },
  { name: 'Supabase', group: 'data' },
  { name: 'TypeScript', group: 'front' },
  { name: 'JavaScript', group: 'front' },
  { name: 'React', group: 'front' },
  { name: 'Next.js', group: 'front' },
    { name: 'Tailwind CSS', group: 'front' },
  { name: 'Framer Motion', group: 'front' },
      { name: 'DomPDF', group: 'back' },
  { name: 'ArPHP', group: 'back' },
  { name: 'Vite', group: 'front' },
  { name: 'WordPress', group: 'front' },
  { name: 'Arabic RTL', group: 'front' },
  { name: 'Figma', group: 'front' },
  { name: 'REST APIs', group: 'back' },
  { name: 'Spatie Permission', group: 'back' },
  { name: 'GitHub Actions', group: 'ops' },
  { name: 'Vercel', group: 'ops' },
  { name: 'cPanel / Hostinger', group: 'ops' },
  { name: 'Git', group: 'ops' },
] as const;
