/* =========================================================
   Sri Tech Associates: project data
   Used by the Projects menu, the category pages (projects.html)
   and the project pages (project.html).

   Scope for every project comes from images/WORK DESCRIPTION.docx.

   TO ADD PHOTOS TO A PROJECT
   1. Put them in images/site-images/<folder>/ named <folder>-1.jpeg,
      <folder>-2.jpeg, ... (the same pattern as the existing ones).
   2. Set `dir` to the folder name and add one caption per photo
      to `photos`, in the same order as the file numbers.
   3. `cover` is the number of the photo used on the card and header.
   ========================================================= */

const TRADES = [
  ["civil", "Civil works"],
  ["interior", "Interior fit-out"],
  ["electrical", "Electrical"],
  ["plumbing", "Plumbing"],
  ["ac", "HVAC"],
  ["signage", "Signage"],
];
const ALL = TRADES.map(([k]) => k);

/* "Work done" list on each project page: shown in build order,
   with these titles, notes and icons (same icons as Services). */
const WORK_ORDER = ["civil", "electrical", "plumbing", "ac", "interior", "signage"];
const TRADE_INFO = {
  civil: {
    title: "Civil works",
    detail: "Masonry, partitions, flooring, false ceilings and waterproofing to prepare the shell.",
    icon: '<path d="M6 42h36M10 42V18l14-10 14 10v24M18 42V28h12v14M10 24h28"/>',
  },
  electrical: {
    title: "Electrical & lighting",
    detail: "Wiring, panels and distribution boards, power and data points, and lighting.",
    icon: '<path d="M27 4L11 27h12l-3 17 17-24H25z"/>',
  },
  plumbing: {
    title: "Plumbing & sanitation",
    detail: "Water supply and drainage lines, kitchen and wash-area plumbing, and sanitary fixtures.",
    icon: '<path d="M6 14h14a6 6 0 0 1 6 6v4M6 8v12M26 24h-4v6h12v-6h-4M28 34v2M24 40c0-2 4-6 4-6s4 4 4 6a4 4 0 0 1-8 0z"/>',
  },
  ac: {
    title: "HVAC & ventilation",
    detail: "Air conditioning, ducting and ventilation, coordinated with the ceiling design.",
    icon: '<path d="M24 4v40M6.7 14l34.6 20M6.7 34l34.6-20M18 6l6 5 6-5M18 42l6-5 6 5M5 21l8 3-2 8M43 27l-8-3 2-8M5 27l8-3M43 21l-8 3"/>',
  },
  interior: {
    title: "Interior fit-out",
    detail: "Joinery, wall finishes, feature elements, furniture and fit-out to the brand's design.",
    icon: '<path d="M8 34V24a4 4 0 0 1 8 0v4h16v-4a4 4 0 0 1 8 0v10zM12 34v6M36 34v6M16 24v-6a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v6"/>',
  },
  signage: {
    title: "Signage & branding",
    detail: "Brand signboards, illuminated fascia and lettering, fabricated and installed.",
    icon: '<rect x="4" y="10" width="40" height="18" rx="2"/><path d="M12 28v14M36 28v14M10 19h8M22 19h16"/>',
  },
};

/* Categories in the Projects menu, in this order.
   A category shows in the menu only if it has at least one project. */
const PROJECT_CATEGORIES = [
  { key: "restaurants", label: "Restaurants & cafés", lead: "Quick-service outlets, dining halls, cafés and kiosks, built around busy kitchens and each brand's look." },
  { key: "retail", label: "Retail & showrooms", lead: "Pharmacies, food stores and showrooms, where the shelving, lighting and storefront do the selling." },
  { key: "offices", label: "Offices & commercial", lead: "Corporate offices, experience centres and commercial spaces, from complete turnkey projects to specific services." },
  { key: "education", label: "Academies & schools", lead: "Learning spaces for academies and schools." },
  { key: "halls", label: "Party halls", lead: "Banquet and party halls, ready for the big day." },
];

/* One entry per project, in the order of the work description.
   scope: services from the work description (F = all six services). */
const F = ALL;
const PROJECTS = [
  {
    slug: "marrybrown", name: "Marrybrown", cat: "restaurants", type: "Quick-service restaurant",
    scope: ["interior", "electrical", "plumbing"],
    desc: "Interior fit-out of a Marrybrown quick-service outlet, with the electrical and plumbing works handled by the same team.",
  },
  {
    slug: "junior-kuppanna", name: "Junior Kuppanna", cat: "restaurants", type: "Restaurant", scope: F,
    desc: "Full turnkey builds for Junior Kuppanna outlets, both in malls and on the street front. The work runs from civil and building services to geometric brand walls, timber screens, an illuminated service counter, a designed wash area and signage.",
    dir: "junior-kuppanna", cover: 9,
    photos: [
      "Dining hall with timber screens and linear lighting",
      "Dining hall with framed artwork",
      "Brand poster wall and curved counter",
      "Heritage timeline wall above banquette seating",
      "Geometric partition in the brand colours",
      "Outlet exterior lit up at night",
      "Street-front outlet on opening day",
      "Mall frontage with the geometric brand wall",
      "Illuminated mall frontage and entry",
      "Service counter passage",
      "Illuminated service counter and brand sign",
      "Brand graphic panel beside the counter",
      "Wash area with pebble mirrors and vessel basins",
    ],
  },
  {
    slug: "the-french-loaf", name: "The French Loaf", cat: "restaurants", type: "Bakery café", scope: F,
    desc: "A complete turnkey fit-out for The French Loaf bakery café, from civil works and building services through to the interiors and signboard.",
  },
  {
    slug: "subway", name: "Subway", cat: "restaurants", type: "Quick-service restaurant", scope: F,
    desc: "A full turnkey Subway outlet: civil, electrical, plumbing and air conditioning, then the brand's interiors, with timber-finish seating, an illuminated logo wall, the sandwich counter with menu screens and a bilingual storefront sign.",
    dir: "subway", cover: 6,
    photos: [
      "Storefront with bilingual signage",
      "Banquette seating with feature panels",
      "Illuminated Subway logo wall",
      "Green-framed window and service station",
      "Dining area with the logo feature wall",
      "Sandwich counter with digital menu boards",
    ],
  },
  {
    slug: "thanjai-veerasamy", name: "Thanjai Veerasamy", cat: "restaurants", type: "Restaurant", scope: F,
    desc: "A turnkey restaurant build for Thanjai Veerasamy, with a dining hall of booth seating under framed linear lighting and an illuminated Tamil signboard on the street front.",
    dir: "thanjai-veerasamy", cover: 1,
    photos: [
      "Dining hall with booth seating and linear lighting",
      "Illuminated Tamil signboard at night",
    ],
  },
  {
    slug: "chai-galli", name: "Chai Galli", cat: "restaurants", type: "Tea café", scope: F,
    desc: "A complete turnkey fit-out for a Chai Galli tea café, from civil works and services to the interiors and signage.",
  },
  {
    slug: "street-of-arabia", name: "Street of Arabia", cat: "restaurants", type: "Food court counter", scope: F,
    desc: "A turnkey counter for Street of Arabia, with a black Arabic-lattice fascia, illuminated brand marks and a lit, slatted counter front.",
    dir: "street-of-arabia", cover: 1,
    photos: [
      "Illuminated counter with Arabic lattice fascia",
      "Counter and kitchen during fit-out",
      "Counter on opening day",
    ],
  },
  {
    slug: "wangs-kitchen", name: "Wang's Kitchen", cat: "restaurants", type: "Restaurant",
    scope: ["interior", "electrical", "plumbing"],
    desc: "Interiors for a Wang's Kitchen restaurant, with the electrical and plumbing works delivered alongside.",
  },
  {
    slug: "frytoon", name: "Frytoon", cat: "restaurants", type: "Quick-service outlet", scope: F,
    desc: "A full turnkey Frytoon outlet, covering civil works, electrical, plumbing, air conditioning, interiors and signage.",
  },
  {
    slug: "bombay-brasserie", name: "Bombay Brasserie", cat: "restaurants", type: "Restaurant", scope: F,
    desc: "A turnkey restaurant fit-out for Bombay Brasserie, covering every service from civil works to the signboard.",
  },
  {
    slug: "vasantha-bhavan", name: "Vasantha Bhavan", cat: "restaurants", type: "Restaurant", scope: F,
    desc: "A turnkey build for Vasantha Bhavan, with a green-tiled counter wall, timber detailing, under-counter lighting and illuminated signage.",
    dir: "vasantha-bhavan", cover: 1,
    photos: ["Counter with illuminated signage and tiled wall"],
  },
  {
    slug: "kobe-sizzlers", name: "Kobe Sizzlers", cat: "restaurants", type: "Restaurant", scope: F,
    desc: "A full turnkey restaurant for Kobe Sizzlers, from civil works and building services to interiors and signage.",
  },
  {
    slug: "the-gourmet-food", name: "The Gourmet Food", cat: "retail", type: "Food store", scope: F,
    desc: "A turnkey store for The Gourmet Food, with an illuminated fascia, metal-framed shelving and a lit display counter.",
    dir: "the-gourmet-food", cover: 1,
    photos: ["Store front with illuminated fascia and shelving"],
  },
  {
    slug: "shanghai-times", name: "Shanghai Times", cat: "restaurants", type: "Restaurant", scope: F,
    desc: "A complete turnkey restaurant fit-out for Shanghai Times, covering civil, MEP, interiors and signage.",
  },
  {
    slug: "meat-and-eat", name: "Meat & Eat (Me Smoke)", cat: "restaurants", type: "Restaurant",
    scope: ["interior", "electrical", "plumbing"],
    desc: "Interiors, electrical and plumbing for the Me Smoke outlet by Meat & Eat, with a glazed entrance, playful neon artwork and a frontage that lights up at night.",
    dir: "meat-eat", cover: 2,
    photos: [
      "Glass entrance with neon script signage",
      "Outlet frontage at night",
      "Neon artwork on the feature wall",
    ],
  },
  {
    slug: "travel-food-services", name: "Travel Food Services (Airport)", cat: "restaurants", type: "Airport food outlet",
    scope: ["interior"],
    desc: "Interior works for a Travel Food Services outlet at the airport.",
  },
  {
    slug: "uma-consumer", name: "Uma Consumer Pvt. Ltd.", cat: "offices", type: "Corporate office", scope: F,
    desc: "A turnkey corporate office for Uma Consumer: a reception and lounge with illustrated murals, a conference room, glass-partitioned cabins, backlit product shelves and finished washrooms.",
    dir: "uma-consumer-pvt-ltd", cover: 2,
    photos: [
      "Waiting lounge with display shelves",
      "Conference room with the brand wall",
      "Lounge with illustrated mural",
      "Backlit product display shelves",
      "Washroom with backlit mirror",
      "Glass-partitioned corridor",
      "Reception with illustrated mural",
    ],
  },
  {
    slug: "ashwathnarayana-eshwara", name: "Ashwathnarayana & Eshwara", cat: "offices", type: "Commercial space", scope: F,
    desc: "A complete turnkey project for Ashwathnarayana & Eshwara, from civil works to interiors and signage.",
  },
  {
    slug: "alchemy-academy", name: "Alchemy Academy", cat: "education", type: "Academy", scope: F,
    desc: "A full turnkey build for Alchemy Academy, covering civil works, electrical, plumbing, air conditioning, interiors and signage.",
  },
  {
    slug: "alphs-engineering", name: "Alphs Engineering", cat: "offices", type: "Office",
    scope: ["electrical", "interior"],
    desc: "Electrical and interior works for Alphs Engineering.",
  },
  {
    slug: "prominance-window-systems", name: "Prominance Window Systems", cat: "offices", type: "Office & experience centre", scope: F,
    desc: "A full turnkey office and experience centre for Prominance uPVC Window Systems: a timber baffle ceiling with a sweeping wave light, a reception and lounge, glazed meeting cabins and displays of their own doors and windows.",
    dir: "prominance-window-system", cover: 1,
    photos: [
      "Lounge with curved display wall and brand screen",
      "Timber baffle ceiling with wave lighting",
      "Corridor and display shelving (panorama)",
      "Banquette seating with planters",
      "Glazed meeting cabin with sliding doors",
      "Reception desk under the wave light",
      "Lounge under the baffle ceiling",
      "Corridor and glazed cabins (panorama)",
      "Product display: folding doors",
    ],
  },
  {
    slug: "global-international-school", name: "Global International School", cat: "education", type: "School",
    scope: ["electrical"],
    desc: "Electrical works for Global International School.",
  },
  {
    slug: "unhcr", name: "UNHCR (DPI)", cat: "offices", type: "Office",
    scope: ["ac", "electrical", "plumbing", "civil", "interior"],
    desc: "Civil, electrical, plumbing, air conditioning and interior works for the DPI office of the United Nations High Commissioner for Refugees.",
  },
  {
    slug: "soundarajan-jewellery", name: "Soundarajan Jewellery", cat: "retail", type: "Jewellery showroom",
    scope: ["electrical"],
    desc: "Electrical works for the Soundarajan Jewellery showroom.",
  },
  {
    slug: "jain-tech-park", name: "Jain Tech Park", cat: "offices", type: "Tech park",
    scope: ["electrical"],
    desc: "Electrical works at Jain Tech Park.",
  },
  {
    slug: "sri-koladi-grand-hall", name: "Sri Koladi Grand Hall", cat: "halls", type: "Party hall",
    scope: ["interior", "electrical"],
    desc: "Interior and electrical works for Sri Koladi Grand Hall.",
  },
  {
    slug: "mahaveer-tea-company", name: "Mahaveer Tea Company", cat: "retail", type: "Tea company",
    scope: ["electrical"],
    desc: "Electrical works for Mahaveer Tea Company.",
  },
  {
    slug: "vivaha-bhojanambu", name: "Vivaha Bhojanambu", cat: "restaurants", type: "Restaurant",
    scope: ["interior"],
    desc: "Interior works for Vivaha Bhojanambu.",
  },
  {
    slug: "thulasi-pharmacy", name: "Thulasi Pharmacy", cat: "retail", type: "Pharmacy",
    scope: ["electrical", "interior"],
    desc: "Interiors and electrical work for a Thulasi Pharmacy store: branded shelving bays for prescriptions, wellness and daily essentials, a billing counter, track lighting and an illuminated storefront.",
    dir: "thulasi-pharmasy", cover: 5,
    photos: [
      "Wellness shelving with timber-slat feature",
      "Daily essentials aisle",
      "Wellness and daily essentials bays under track lights",
      "Billing counter",
      "Prescription counter and medicine shelving",
      "Illuminated storefront",
    ],
  },
  {
    slug: "book-water", name: "Book Water", cat: "offices", type: "Office",
    scope: ["electrical", "interior"],
    desc: "Interiors and electrical work for the Book Water office: open-plan workstations with brand-blue partitions and an illuminated logo sign.",
    dir: "book-water", cover: 1,
    photos: [
      "Open-plan workstations in the brand blue",
      "Illuminated Book Water sign",
      "L-shaped workstation run",
      "Workstation bays with partition panels",
    ],
  },
  {
    slug: "vanakkam-cafe", name: "Vanakkam Café", cat: "restaurants", type: "Café", scope: F,
    desc: "A full turnkey café for Vanakkam Café, with a warmly lit frontage and an outdoor garden dining area on turf, with timber benches and bamboo screening.",
    dir: "vanakkam-cafe", cover: 1,
    photos: [
      "Café frontage at night",
      "Garden seating on turf with bamboo screening",
      "Garden dining with timber benches",
    ],
  },
  {
    slug: "tea-break", name: "Tea Break", cat: "restaurants", type: "Tea kiosk",
    scope: ["interior", "electrical"],
    desc: "Interiors and electrical work for a Tea Break kiosk: a compact container unit with an illuminated sign and service counter.",
    dir: "tea-break", cover: 1,
    photos: ["Container kiosk with illuminated signage"],
  },
  {
    slug: "madras-canteen", name: "Madras Canteen", cat: "restaurants", type: "Restaurant", scope: F,
    desc: "A turnkey build for Madras Canteen, with checkered flooring, a tiled dado, brick-finish counters, steel-framed glazing and an exposed teal ceiling.",
    dir: "madraas-canteen", cover: 2,
    photos: [
      "Chiller bay with tiled dado and checkered floor",
      "Dining area under the exposed teal ceiling",
      "Brick-finish counter with steel-framed glazing",
      "Counter and glazed kitchen partition",
    ],
  },
  {
    slug: "cafe-udupi-ruchi", name: "Cafe Udupi Ruchi", cat: "restaurants", type: "Restaurant",
    scope: ["electrical"],
    desc: "Electrical works for Cafe Udupi Ruchi.",
  },
  {
    slug: "evergreen-air-system", name: "Evergreen Air System", cat: "offices", type: "Office",
    scope: ["interior"],
    desc: "Interior works for Evergreen Air System.",
  },
  {
    slug: "super-gas", name: "Super Gas", cat: "offices", type: "Office",
    scope: ["electrical"],
    desc: "Electrical works for the Super Gas office, including the lighting for the backlit reception, the display niche and the open-plan workstation floor.",
    dir: "super-gas", cover: 1,
    photos: [
      "Reception with backlit branding and vertical garden",
      "Open-plan workstations",
      "Cylinder display niche with vertical garden",
    ],
  },
];

/* Helpers */
const projectHasPhotos = (p) => !!(p.photos && p.photos.length);
/* Only projects with photos get a card, a page and a place in the
   Projects menu. The others still appear in the home-page client list. */
const SHOWN_PROJECTS = PROJECTS.filter(projectHasPhotos);
const projectPhoto = (p, i) => `images/site-images/${p.dir}/${p.dir}-${i + 1}.jpeg`;
const projectCover = (p) => (projectHasPhotos(p) ? projectPhoto(p, (p.cover || 1) - 1) : "");
const projectWork = (p) => WORK_ORDER.filter((k) => p.scope.includes(k));
const projectsIn = (cat) => SHOWN_PROJECTS.filter((p) => p.cat === cat);
