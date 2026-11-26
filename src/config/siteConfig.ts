/**
 * Central Brand, Contact & Content Configuration
 * --------------------------------------------------------------------------
 * Edit this file to update Yassin Boukassoula's personal details, contact
 * links, skills, services, process steps, principles, and toolset without
 * modifying any UI components.
 */

export interface SkillItem {
  id: string;
  name: string;
  focus: string;
}

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  projectTypeOption: string;
  description: string;
  deliverables: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export interface TechnologyItem {
  id: string;
  name: string;
  category: string;
}

const whatsappPrefill =
  'Hello Yassin! I discovered your portfolio and would like to discuss a website project.';

export const siteConfig = {
  brand: {
    monogram: 'YB.',
    wordmark: 'YB. DIGITAL',
    fullName: 'Yassin Boukassoula',
    role: 'Independent Web Developer',
    location: 'Tunisia',
    heroLabel: 'Independent Web Developer · Tunisia',
    primaryTagline: 'DIGITAL EXPERIENCES. EXCEPTIONAL RESULTS.',
    secondaryTagline: 'Where creativity meets technology.',
    positioning:
      'I create exceptional digital experiences that transform ideas into elegant, functional and memorable websites.',
    philosophy:
      'Great websites are not simply built. They are carefully designed to create experiences, establish trust and help businesses grow.',
    footerTagline: 'Crafting digital experiences with purpose and precision.',
  },

  heroImage: '/src/assets/images/hero_luxury_sculpture_1795714894409.jpg',

  contact: {
    email: 'yassbokmoh@gmail.com',
    emailHref: 'mailto:yassbokmoh@gmail.com',
    whatsappDisplay: '+216 29 004 981',
    whatsappNumber: '21629004981',
    whatsappPrefillMessage: whatsappPrefill,
    whatsappHref: `https://wa.me/21629004981?text=${encodeURIComponent(whatsappPrefill)}`,
    facebookUrl: 'https://www.facebook.com/share/1JB2SNhzug/',
  },

  navigation: [
    {label: 'HOME', href: '#home', id: 'home'},
    {label: 'ABOUT', href: '#about', id: 'about'},
    {label: 'SERVICES', href: '#services', id: 'services'},
    {label: 'WORK', href: '#work', id: 'work'},
    {label: 'PROCESS', href: '#process', id: 'process'},
    {label: 'CONTACT', href: '#contact', id: 'contact'},
  ],

  /**
   * Editable Skills List
   * Add, remove, or reorder entries here to update the About section.
   */
  skills: [
    {id: 'html5', name: 'HTML5', focus: 'Semantic document architecture'},
    {id: 'css3', name: 'CSS3', focus: 'Editorial layouts & responsive grids'},
    {id: 'javascript', name: 'JavaScript', focus: 'Interactive front-end logic'},
    {id: 'responsive', name: 'Responsive Web Design', focus: 'Fluid desktop to mobile adaptation'},
    {id: 'ui-ux', name: 'UI/UX Design', focus: 'Clear visual hierarchy & user flow'},
    {id: 'optimization', name: 'Website Optimization', focus: 'Clean markup & fast loading'},
    {id: 'frontend', name: 'Frontend Development', focus: 'Modern component-driven interfaces'},
    {id: 'ecommerce-concepts', name: 'E-commerce Website Concepts', focus: 'Product showcase & storefront UX'},
  ] satisfies SkillItem[],

  services: [
    {
      number: '01',
      id: 'website-development',
      title: 'WEBSITE DEVELOPMENT',
      projectTypeOption: 'Business / Corporate Website',
      description:
        'Modern, responsive and visually impressive websites designed to communicate your brand identity and provide exceptional user experiences.',
      deliverables: [
        'Business websites',
        'Corporate websites',
        'Personal websites',
        'Responsive development',
        'Website maintenance options',
      ],
    },
    {
      number: '02',
      id: 'landing-page-design',
      title: 'LANDING PAGE DESIGN',
      projectTypeOption: 'Landing Page Design',
      description:
        'Strategically structured landing pages designed to capture attention, communicate your offer and encourage visitors to take action.',
      deliverables: [
        'Product landing pages',
        'Marketing landing pages',
        'Lead generation pages',
        'Promotional websites',
        'Conversion-focused layouts',
      ],
    },
    {
      number: '03',
      id: 'ecommerce-development',
      title: 'E-COMMERCE DEVELOPMENT',
      projectTypeOption: 'E-Commerce Storefront',
      description:
        'Beautiful online shopping experiences that help brands showcase products and create a professional digital storefront.',
      deliverables: [
        'Fashion websites',
        'Product catalogs',
        'Online store interfaces',
        'Shopping experience design',
        'Responsive product pages',
      ],
    },
  ] satisfies ServiceItem[],

  process: [
    {
      number: '01',
      title: 'DISCOVER',
      description:
        'Understand the business, objectives, target audience and project requirements.',
    },
    {
      number: '02',
      title: 'DESIGN',
      description:
        'Develop the visual direction, page structure and user experience.',
    },
    {
      number: '03',
      title: 'DEVELOP',
      description:
        'Transform the approved design into a responsive, functional website.',
    },
    {
      number: '04',
      title: 'DELIVER',
      description:
        'Test the website, review the details and prepare it for launch.',
    },
  ] satisfies ProcessStep[],

  principles: [
    {
      number: '01',
      title: 'DESIGN WITH PURPOSE',
      description:
        'Every design decision should support the brand and its objectives.',
    },
    {
      number: '02',
      title: 'MOBILE FIRST',
      description:
        'Websites should look and work beautifully on every screen.',
    },
    {
      number: '03',
      title: 'ATTENTION TO DETAIL',
      description:
        'Spacing, typography, interactions and performance matter.',
    },
    {
      number: '04',
      title: 'DIRECT COMMUNICATION',
      description:
        'A straightforward and collaborative approach throughout the project.',
    },
  ] satisfies PrincipleItem[],

  technologies: [
    {id: 'html5', name: 'HTML5', category: 'Markup'},
    {id: 'css3', name: 'CSS3', category: 'Styling'},
    {id: 'javascript', name: 'JavaScript', category: 'Logic'},
    {id: 'responsive', name: 'Responsive Design', category: 'Layout'},
    {id: 'git', name: 'Git', category: 'Version Control'},
    {id: 'github', name: 'GitHub', category: 'Collaboration'},
    {id: 'figma', name: 'Figma', category: 'Interface Design'},
    {id: 'vscode', name: 'VS Code', category: 'Environment'},
  ] satisfies TechnologyItem[],
};
