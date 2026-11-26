/**
 * Portfolio Projects Data
 * --------------------------------------------------------------------------
 * Structured project registry. Concept projects are explicitly labeled as
 * CONCEPT PROJECTS and can be replaced or extended with real client projects
 * simply by updating this array.
 */

export type ProjectCategory =
  | 'ALL'
  | 'BUSINESS WEBSITES'
  | 'E-COMMERCE'
  | 'LANDING PAGES';

export interface ProjectScreen {
  id: string;
  label: string;
  headline: string;
  subline: string;
  layoutType: 'homepage' | 'catalog' | 'detail' | 'contact';
  highlights: string[];
  accentValue?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  industry: string;
  filterCategory: Exclude<ProjectCategory, 'ALL'>;
  statusLabel: 'CONCEPT PROJECT' | 'CLIENT PROJECT';
  statusNote: string;
  shortDescription: string;
  overview: string;
  designInspiration: string;
  objectives: string[];
  visualIdentity: {
    typography: string;
    palette: {name: string; hex: string}[];
    mood: string;
  };
  mainDesignDecisions: string[];
  technologies: string[];
  heroImage: string;
  imageAlt: string;
  screens: ProjectScreen[];
  desktopHighlights: string[];
  mobileHighlights: string[];
}

export const projectFilterCategories: ProjectCategory[] = [
  'ALL',
  'BUSINESS WEBSITES',
  'E-COMMERCE',
  'LANDING PAGES',
];

export const projectsData: ProjectItem[] = [
  {
    id: 'maison-studio',
    number: '01',
    title: 'MAISON STUDIO',
    industry: 'Fashion & E-Commerce',
    filterCategory: 'E-COMMERCE',
    statusLabel: 'CONCEPT PROJECT',
    statusNote:
      'Visual & front-end interface concept created to demonstrate luxury fashion e-commerce design.',
    shortDescription:
      'An editorial fashion storefront concept uniting restrained neutral palettes, lookbook storytelling, and structured product discovery.',
    overview:
      'Maison Studio is a concept e-commerce experience tailored for an independent contemporary fashion label. The interface balances full-bleed lookbook photography with disciplined grid architecture so collections feel curated rather than crowded.',
    designInspiration:
      'Architectural stone showrooms, print fashion monographs, and tactile minimalist tailoring where negative space frames every garment.',
    objectives: [
      'Present seasonal outerwear and leather goods in an uncluttered editorial storefront.',
      'Design a seamless transition between homepage lookbook storytelling and product inspection.',
      'Ensure effortless browsing across desktop lookbooks and single-thumb mobile product pages.',
    ],
    visualIdentity: {
      typography: 'High-contrast editorial serif headers paired with crisp grotesque product specs.',
      palette: [
        {name: 'Obsidian Ink', hex: '#0D0D0D'},
        {name: 'Warm Travertine', hex: '#EAE5DD'},
        {name: 'Espresso Leather', hex: '#4A392E'},
        {name: 'Brushed Brass', hex: '#C9A96E'},
      ],
      mood: 'Tactile, quiet luxury, architectural.',
    },
    mainDesignDecisions: [
      'Used asymmetric two-column lookbook grids on the homepage so featured silhouettes command focus without competing banners.',
      'Designed an interactive product detail concept with fabric composition tabs, sizing guidance, and sticky add-to-bag ergonomics on mobile.',
      'Kept filtering minimal (Category & Material) to preserve browsing calm while maintaining fast discovery.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'E-Commerce UX'],
    heroImage: '/src/assets/images/project_maison_studio_1795714893760.jpg',
    imageAlt:
      'Tailored charcoal wool coat and dark leather accessories displayed on travertine stone for the Maison Studio concept project',
    screens: [
      {
        id: 'homepage',
        label: 'Homepage',
        headline: 'AUTUMN TAILORING — EDITION 04',
        subline: 'Full-width editorial hero with curated seasonal capsule entry points.',
        layoutType: 'homepage',
        highlights: ['Editorial Lookbook Split', 'Capsule Navigation', 'Minimal Header Bar'],
        accentValue: 'Collection 04',
      },
      {
        id: 'listing',
        label: 'Product Listing',
        headline: 'CURATED OUTERWEAR & GOODS',
        subline: '3-column desktop catalog grid with clean material filters and hover alternate views.',
        layoutType: 'catalog',
        highlights: ['Coat in Charcoal Wool', 'Structured Calfskin Tote', 'Chelsea Calf Boots'],
        accentValue: '12 Pieces',
      },
      {
        id: 'detail',
        label: 'Product Detail',
        headline: 'ARCHITECTURAL WOOL OVERCOAT',
        subline: 'Split gallery and specification sheet with size guide and care notes.',
        layoutType: 'detail',
        highlights: ['100% Virgin Wool', 'Sizes XS — XL', 'Tailored Silhouette'],
        accentValue: 'Detail View',
      },
    ],
    desktopHighlights: [
      '12-column editorial catalog grid with sticky specification panel on product detail views.',
      'Generous whitespace margins separating lookbook imagery from garment pricing and sizing.',
    ],
    mobileHighlights: [
      'Full-bleed swipeable garment preview card with thumb-reachable size selector.',
      'Collapsed drawer navigation preserving maximum screen height for photography.',
    ],
  },
  {
    id: 'atelier-cafe',
    number: '02',
    title: 'ATELIER CAFÉ',
    industry: 'Hospitality & Artisanal Dining',
    filterCategory: 'BUSINESS WEBSITES',
    statusLabel: 'CONCEPT PROJECT',
    statusNote:
      'Visual & front-end concept demonstrating atmospheric hospitality storytelling and table reservation flows.',
    shortDescription:
      'A warm, atmospheric hospitality website concept designed for an artisanal café and evening bistro.',
    overview:
      'Atelier Café explores how digital design can translate the sensory warmth of roasted walnut tables, amber candlelight, and specialty coffee into an inviting online presence that guides guests straight to the menu or table booking.',
    designInspiration:
      'Intimate European and Mediterranean evening cafés, tactile linen-bound menus, and warm chiaroscuro interior photography.',
    objectives: [
      'Establish immediate atmosphere within the opening viewport without heavy visual clutter.',
      'Structure morning espresso and evening pastry menus for quick scanning on mobile devices.',
      'Highlight a clear, friction-free reservation call-to-action.',
    ],
    visualIdentity: {
      typography: 'Classic serif course titles paired with warm, readable sans-serif descriptions.',
      palette: [
        {name: 'Roasted Espresso', hex: '#14110F'},
        {name: 'Walnut Ember', hex: '#3B281B'},
        {name: 'Amber Glow', hex: '#D49B54'},
        {name: 'Linen Cream', hex: '#F3ECE1'},
      ],
      mood: 'Intimate, tactile, sensory warmth.',
    },
    mainDesignDecisions: [
      'Organised the menu interface into clean Day & Evening tabs so visitors never scroll through overwhelming lists.',
      'Placed the table reservation action in both the hero and a dedicated quiet closing band with opening hours.',
      'Balanced dark walnut surfaces with warm cream typography to maintain comfortable evening contrast.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design', 'UI/UX Design'],
    heroImage: '/src/assets/images/project_atelier_cafe_1795714895061.jpg',
    imageAlt:
      'Handcrafted ceramic espresso cup on a dark roasted walnut table beneath a warm amber pendant light for Atelier Café concept',
    screens: [
      {
        id: 'homepage',
        label: 'Homepage',
        headline: 'CRAFTED ROASTS & EVENING PAIRING',
        subline: 'Atmospheric full-bleed hero introducing the space, ethos, and daily hours.',
        layoutType: 'homepage',
        highlights: ['Space & Story Intro', 'Daily Hours Band', 'Reserve a Table CTA'],
        accentValue: 'Open Daily',
      },
      {
        id: 'menu',
        label: 'Menu Interface',
        headline: 'ESPRESSO BAR & SEASONAL PLATES',
        subline: 'Tabbed menu architecture separating single-origin pours from artisanal pastries.',
        layoutType: 'catalog',
        highlights: ['Single Origin Espresso', 'Cardamom Brioche', 'Cold Steeped Cascara'],
        accentValue: 'Menu Study',
      },
      {
        id: 'reservation',
        label: 'Reservation CTA',
        headline: 'RESERVE YOUR TABLE',
        subline: 'Focused booking prompt with date, party size selector, and direct contact link.',
        layoutType: 'contact',
        highlights: ['Party Size Selector', 'Evening Seating Times', 'Location & Directions'],
        accentValue: 'Table Flow',
      },
    ],
    desktopHighlights: [
      'Split menu layout pairing editorial photography beside finely spaced pricing rows.',
      'Clear reservation banner anchoring the bottom of the storytelling flow.',
    ],
    mobileHighlights: [
      'One-tap menu category switcher designed for guests checking offerings on the go.',
      'Large tap-friendly reservation and map buttons with zero horizontal scrolling.',
    ],
  },
  {
    id: 'forma-digital',
    number: '03',
    title: 'FORMA DIGITAL',
    industry: 'Creative Technology & Agency',
    filterCategory: 'LANDING PAGES',
    statusLabel: 'CONCEPT PROJECT',
    statusNote:
      'Visual & front-end concept built to showcase modern creative agency positioning and typographic precision.',
    shortDescription:
      'A minimalist, typography-led landing page and agency showcase concept built around disciplined grid geometry.',
    overview:
      'Forma Digital is a concept site for a contemporary design and engineering studio. Relying on stark concrete minimalism, precise hairline borders, and disciplined typographic scale, it demonstrates how restraint communicates confidence.',
    designInspiration:
      'Swiss international typographic style, architectural concrete galleries, and directional gallery lighting.',
    objectives: [
      'Lead with an unmistakable typographic statement above the fold.',
      'Present studio capabilities, selected concept disciplines, and contact initiation in a crisp vertical cadence.',
      'Demonstrate fluid layout transitions without decorative noise.',
    ],
    visualIdentity: {
      typography: 'Oversized geometric headline cadence balanced with structured editorial captions.',
      palette: [
        {name: 'Gallery Concrete', hex: '#111213'},
        {name: 'Anodized Slate', hex: '#1C1E20'},
        {name: 'Solar Beam', hex: '#D9A75A'},
        {name: 'Chalk White', hex: '#F4F4F2'},
      ],
      mood: 'Disciplined, sculptural, futuristic.',
    },
    mainDesignDecisions: [
      'Replaced traditional multi-card clutter with a structured index layout divided by thin 1px hairlines.',
      'Created a crisp Services band pairing numbered disciplines with concise scope summaries.',
      'Streamlined the Contact section into a single focused brief prompt for rapid lead capture.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Frontend Architecture', 'Typography Systems'],
    heroImage: '/src/assets/images/project_forma_digital_1795714894856.jpg',
    imageAlt:
      'Minimalist dark architectural concrete gallery illuminated by a diagonal golden light beam for Forma Digital concept',
    screens: [
      {
        id: 'homepage',
        label: 'Agency Homepage',
        headline: 'ARCHITECTURE FOR THE MODERN WEB',
        subline: 'Bold typographic opening framed by architectural light and grid coordinates.',
        layoutType: 'homepage',
        highlights: ['Editorial Positioning', 'Grid Frame System', 'Primary Brief Action'],
        accentValue: 'Studio Concept',
      },
      {
        id: 'services',
        label: 'Services Section',
        headline: 'STRATEGY · INTERFACE · CODE',
        subline: 'Three-row interactive capability index with expandable scope details.',
        layoutType: 'catalog',
        highlights: ['Brand Systems', 'Interactive Front-End', 'Design Engineering'],
        accentValue: '03 Disciplines',
      },
      {
        id: 'gallery',
        label: 'Project & Contact',
        headline: 'CURATED SHOWCASE & INQUIRY',
        subline: 'Asymmetric gallery frames leading directly into a clean project initiation form.',
        layoutType: 'contact',
        highlights: ['Asymmetric Frames', 'Direct Brief Form', 'Clean Typographic Footer'],
        accentValue: 'Brief Flow',
      },
    ],
    desktopHighlights: [
      'Full-width typographic grid with balanced vertical rhythm and zero visual noise.',
      'Interactive capability rows highlighting scope without page bloat.',
    ],
    mobileHighlights: [
      'Clean stacked discipline index maintaining crisp contrast and effortless vertical pacing.',
      'Compact single-screen contact drawer accessible from every section.',
    ],
  },
  {
    id: 'elegance',
    number: '04',
    title: 'ÉLÉGANCE',
    industry: 'Luxury Fashion & Fine Jewelry',
    filterCategory: 'E-COMMERCE',
    statusLabel: 'CONCEPT PROJECT',
    statusNote:
      'Visual & front-end luxury maison concept crafted to illustrate refined collection presentation.',
    shortDescription:
      'A high-fashion editorial and fine jewelry e-commerce concept built on obsidian silk textures and champagne highlights.',
    overview:
      'Élégance envisions the digital flagship of an independent haute couture and fine jewelry house. Every screen pairs dark chiaroscuro photography with deliberate serif pacing to evoke the stillness of a private salon appointment.',
    designInspiration:
      'Private Parisian jewelry salons, draped dark silk, and sculptural goldsmith craftsmanship.',
    objectives: [
      'Elevate high-value pieces through unhurried editorial spacing and low-key contrast.',
      'Craft a collection page that reads like an exhibition catalog rather than a discount grid.',
      'Deliver a serene, responsive shopping presentation on both widescreen monitors and phones.',
    ],
    visualIdentity: {
      typography: 'Refined editorial serif titles with delicate tracked uppercase collection labels.',
      palette: [
        {name: 'Noir Velvet', hex: '#080808'},
        {name: 'Obsidian Slate', hex: '#161616'},
        {name: 'Sculpted Gold', hex: '#C9A96E'},
        {name: 'Silk Ivory', hex: '#F5F3EF'},
      ],
      mood: 'Haute couture, luminous, serene.',
    },
    mainDesignDecisions: [
      'Adopted a dark-canvas 60-30-10 color budget so brushed gold pieces naturally draw the eye.',
      'Designed an exhibition-style collection view with large imagery and subtle material provenance lines.',
      'Built responsive product cards that maintain 4:3 visual integrity across tablet and smartphone viewports.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Layout', 'Luxury UI Design'],
    heroImage: '/src/assets/images/project_elegance_luxury_1795714895426.jpg',
    imageAlt:
      'Sculptural brushed gold necklace, cuff, and earrings resting on black slate and draped charcoal silk for the Élégance concept',
    screens: [
      {
        id: 'homepage',
        label: 'Maison Homepage',
        headline: 'SCULPTED GOLD & SILK EDITION',
        subline: 'Chiaroscuro hero showcase inviting visitors into the seasonal jewelry capsule.',
        layoutType: 'homepage',
        highlights: ['Salon Storytelling', 'Material Provenance', 'Private Viewing CTA'],
        accentValue: 'Capsule I',
      },
      {
        id: 'collection',
        label: 'Collection Page',
        headline: 'EXHIBITION CATALOG',
        subline: 'Spacious two-column editorial display highlighting craft and silhouette.',
        layoutType: 'catalog',
        highlights: ['Sculpted Collar', 'Hammered Drops', 'Hand-Formed Cuff'],
        accentValue: 'Fine Jewelry',
      },
      {
        id: 'product',
        label: 'Product Presentation',
        headline: 'BESPOKE PIECE PRESENTATION',
        subline: 'Focused craftsmanship breakdown with responsive sizing and inquiry flow.',
        layoutType: 'detail',
        highlights: ['Brushed 18k Finish', 'Crafted Details', 'Responsive Gallery'],
        accentValue: 'Piece Study',
      },
    ],
    desktopHighlights: [
      'Cinematic 1440px showcase balancing generous black canvas with sculpted gold highlights.',
      'Refined collection navigation keeping attention firmly on piece craftsmanship.',
    ],
    mobileHighlights: [
      'Adaptive 4:3 visual cards and clear typography ensuring zero crowding on 360px–430px screens.',
      'Touch-calibrated collection filters and inquiry CTA.',
    ],
  },
];
