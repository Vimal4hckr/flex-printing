export const HERO_SERVICES: string[] = [
  'Flex Printing',
  'Banner Printing',
  'Vinyl Printing',
  'Digital Printing',
  'LED Sign Boards',
  'Large Format',
];

export const ALL_PRINT_SERVICES: string[] = [
  'Flex Printing',
  'Banner Printing',
  'Vinyl Printing',
  'Sunboard Printing',
  'LED Sign Boards',
  'Sticker Printing',
  'Poster Printing',
  'Digital Printing',
  'Large Format Printing',
  'Advertising Materials',
];

export const MARQUEE_ITEMS: string[] = [
  'FLEX PRINTING',
  'BANNER PRINTING',
  'VINYL PRINTING',
  'DIGITAL PRINTING',
  'SIGNAGE',
  'LARGE FORMAT PRINTING',
  'BRANDING',
];

export interface GalleryWorldItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  caption: string;
  image: string;
  objectPosition: string;
}

export const STUDIO_GALLERY_ITEMS: GalleryWorldItem[] = [
  {
    id: 'machines',
    number: '01',
    title: 'Printing Machines',
    subtitle: 'High-speed industrial solvent & UV roll-to-roll presses',
    caption: 'Precision printhead carriages engineered for crisp 1440 DPI outdoor clarity across massive flex spans.',
    image: '/src/assets/images/print_flex_machine_1796664312143.jpg',
    objectPosition: 'center center',
  },
  {
    id: 'colour',
    number: '02',
    title: 'Colour and Creativity',
    subtitle: 'CMYK profile calibration & custom ink density control',
    caption: 'Rich pigment saturation tuned for Tamil Nadu sunlight durability and unmistakable brand recall.',
    image: '/src/assets/images/print_color_craft_1796664314822.jpg',
    objectPosition: 'center center',
  },
  {
    id: 'material',
    number: '03',
    title: 'Material and Texture',
    subtitle: 'Star flex, backlit vinyl, cast acrylic & matte sunboard',
    caption: 'Carefully sourced heavy-GSM substrates, precision die-cut sticker stock, and weatherproof laminates.',
    image: '/src/assets/images/print_vinyl_stickers_1796664313600.jpg',
    objectPosition: 'center center',
  },
  {
    id: 'creations',
    number: '04',
    title: 'Finished Creations',
    subtitle: 'End-to-end fabrication & on-site Coimbatore installation',
    caption: 'From luminous storefront fascias to grand stage backdrops installed cleanly on schedule.',
    image: '/src/assets/images/print_retail_signage_1796664313261.jpg',
    objectPosition: 'center center',
  },
];

export const BUSINESS_CONTACT = {
  brandName: 'SANJAY FLEX PRINTING',
  tagline: 'WE MAKE YOUR IDEAS VISIBLE.',
  supportingTagline: 'Creative Printing. Powerful Impressions.',
  location: 'Coimbatore, Tamil Nadu, India',
  addressLine: 'Cross Cut Road, Gandhipuram, Coimbatore 641012',
  phoneDisplay: '+91 80569 38122',
  phoneHref: 'tel:+918056938122',
  whatsappNumber: '918056938122',
  whatsappMessage:
    'Hello Sanjay Flex Printing, I would like to enquire about your printing services.',
  whatsappHref:
    'https://wa.me/918056938122?text=Hello%20Sanjay%20Flex%20Printing%2C%20I%20would%20like%20to%20enquire%20about%20your%20printing%20services.',
  email: 'geniiusinfo@gmail.com',
  emailHref: 'mailto:geniiusinfo@gmail.com',
  instagramHandle: '@sparrow_sanju789_',
  instagramHref: 'https://www.instagram.com/sparrow_sanju789_/',
};
