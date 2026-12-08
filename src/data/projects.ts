export interface FeaturedProject {
  id: string;
  number: string;
  year: string;
  title: string;
  shortTitle: string;
  categories: [string, string];
  image: string;
  location: string;
  substrate: string;
  dimensions: string;
  finish: string;
  summary: string;
  deliverables: string[];
}

export interface OtherWorkItem {
  id: string;
  name: string;
  year: string;
  services: string;
  previewImage: string;
  description: string;
  specs: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'flex-banner-collection',
    number: '01',
    year: '(2026)',
    title: 'FLEX BANNER COLLECTION',
    shortTitle: 'FLEX BANNER\nCOLLECTION',
    categories: ['Flex Printing', 'Advertising'],
    image: '/src/assets/images/print_flex_machine_1796664312143.jpg',
    location: 'Avinashi Road & Gandhipuram, Coimbatore',
    substrate: '440 GSM Heavy Star Backlit & Frontlit Flex',
    dimensions: '40 ft × 20 ft Hoarding Span',
    finish: 'UV-Resistant Solvent Ink + Reinforced Eyelets',
    summary:
      'High-impact outdoor hoarding and commercial banner series engineered for maximum street visibility across Coimbatore’s busiest arterial corridors.',
    deliverables: [
      'High-resolution CMYK color separation',
      'Seamless wide-format solvent printing',
      'Heavy-duty MS frame tensioning & mounting',
    ],
  },
  {
    id: 'retail-branding',
    number: '02',
    year: '(2026)',
    title: 'RETAIL BRANDING',
    shortTitle: 'RETAIL\nBRANDING',
    categories: ['Shop Signage', 'Branding'],
    image: '/src/assets/images/print_retail_signage_1796664313261.jpg',
    location: 'RS Puram, Coimbatore',
    substrate: '3mm ACP Cladding + Matte Black Acrylic',
    dimensions: '24 ft × 5 ft Storefront Fascia',
    finish: 'CNC Routed Letters + Diffused Warm LED',
    summary:
      'Complete architectural storefront identity combining crisp illuminated fascia lettering, glass window vinyl graphics, and interior sunboard directional panels.',
    deliverables: [
      'Custom storefront fascia fabrication',
      'Frosted & one-way vision glass vinyl',
      'In-store sunboard display panels',
    ],
  },
  {
    id: 'event-visuals',
    number: '03',
    year: '(2026)',
    title: 'EVENT VISUALS',
    shortTitle: 'EVENT\nVISUALS',
    categories: ['Event Backdrops', 'Large Format Printing'],
    image: '/src/assets/images/print_event_backdrop_1796664313566.jpg',
    location: 'CODISSIA Trade Fair Complex, Coimbatore',
    substrate: 'Non-Reflective Matte Fabric & Star Flex',
    dimensions: '48 ft × 18 ft Main Stage Backdrop',
    finish: 'Anti-Glare Stage Finish + Truss Wrapping',
    summary:
      'Monumental exhibition hall backdrops, sponsor walls, and directional totems designed to hold razor-sharp colour fidelity under intense stage lighting.',
    deliverables: [
      'Seamless panoramic stage backdrop',
      'Standee & pavilion branding graphics',
      'Overnight venue rigging & alignment',
    ],
  },
  {
    id: 'vinyl-studio',
    number: '04',
    year: '(2026)',
    title: 'VINYL STUDIO',
    shortTitle: 'VINYL\nSTUDIO',
    categories: ['Vinyl Printing', 'Stickers'],
    image: '/src/assets/images/print_vinyl_stickers_1796664313600.jpg',
    location: 'Peelamedu & Race Course, Coimbatore',
    substrate: 'Cast Polymeric Vinyl + Matte Overlaminate',
    dimensions: 'Custom Die-Cut & Wall Wrap Formats',
    finish: 'Precision Plotter Contour Cut',
    summary:
      'Bespoke adhesive graphics spanning custom product packaging stickers, showroom wall murals, and commercial vehicle fleet wraps built to resist scratches and monsoon weather.',
    deliverables: [
      'Precision contour-cut brand stickers',
      'Bubble-free architectural wall vinyl',
      'Commercial fleet branding decals',
    ],
  },
  {
    id: 'signature-signage',
    number: '05',
    year: '(2026)',
    title: 'SIGNATURE SIGNAGE',
    shortTitle: 'SIGNATURE\nSIGNAGE',
    categories: ['LED Sign Boards', 'Commercial Printing'],
    image: '/src/assets/images/print_led_board_1796664314075.jpg',
    location: 'Saibaba Colony, Coimbatore',
    substrate: 'Brushed Stainless Steel + Cast Acrylic',
    dimensions: '18 ft × 4 ft Halo-Lit Channel Letters',
    finish: 'IP67 Waterproof SMD LED Modules',
    summary:
      'Three-dimensional backlit channel letter signage engineered with precision laser-cut aluminum returns and crisp halo illumination for unmistakable night presence.',
    deliverables: [
      '3D stainless & acrylic channel letters',
      'Weather-sealed IP67 LED wiring',
      'Architectural elevation mounting',
    ],
  },
];

export const OTHER_WORKS: OtherWorkItem[] = [
  {
    id: 'promotional-flex-campaign',
    name: 'Promotional Flex Campaign',
    year: '2026',
    services: 'Flex Printing',
    previewImage: '/src/assets/images/print_flex_machine_1796664312143.jpg',
    description: 'Multi-location citywide retail launch banners printed on high-tensile 440 GSM frontlit flex.',
    specs: '1440 DPI Solvent · Weatherproof Eyelets · 60+ Units',
  },
  {
    id: 'business-advertising',
    name: 'Business Advertising',
    year: '2026',
    services: 'Banner Printing',
    previewImage: '/src/assets/images/print_color_craft_1796664314822.jpg',
    description: 'Roll-up standees, pole kiosks, and storefront hanging banners for seasonal brand promotions.',
    specs: 'Matte PVC Media · Aluminum Retractable Stands',
  },
  {
    id: 'wedding-event-designs',
    name: 'Wedding Event Designs',
    year: '2026',
    services: 'Event Printing',
    previewImage: '/src/assets/images/print_event_backdrop_1796664313566.jpg',
    description: 'Custom welcome boards, mandapam stage backdrops, and directional venue signage in matte finish.',
    specs: '5mm Sunboard · Anti-Glare Laminate · Custom Die-Cut',
  },
  {
    id: 'retail-shop-graphics',
    name: 'Retail Shop Graphics',
    year: '2026',
    services: 'Vinyl Printing',
    previewImage: '/src/assets/images/print_retail_signage_1796664313261.jpg',
    description: 'Window branding, frosted privacy films, and aisle display wraps for flagship boutiques.',
    specs: 'High-Tack Polymeric Vinyl · Matte UV Guard',
  },
  {
    id: 'corporate-branding',
    name: 'Corporate Branding',
    year: '2026',
    services: 'Signage',
    previewImage: '/src/assets/images/print_led_board_1796664314075.jpg',
    description: 'Reception acrylic logos, office wayfinding plaques, and illuminated exterior nameboards.',
    specs: 'Laser-Cut Acrylic · Brushed Steel Standoffs',
  },
  {
    id: 'product-stickers',
    name: 'Product Stickers',
    year: '2026',
    services: 'Sticker Printing',
    previewImage: '/src/assets/images/print_vinyl_stickers_1796664313600.jpg',
    description: 'Waterproof die-cut packaging labels and tamper-evident branding seals on roll & sheet stock.',
    specs: 'Kiss-Cut & Die-Cut · Metallic & Matte Stocks',
  },
  {
    id: 'outdoor-advertising',
    name: 'Outdoor Advertising',
    year: '2026',
    services: 'Large Format Printing',
    previewImage: '/src/assets/images/print_flex_machine_1796664312143.jpg',
    description: 'Highway gantry prints, backlit bus shelter panels, and building facade mesh wraps.',
    specs: 'Perforated Mesh & Star Flex · UV-Cured Inks',
  },
  {
    id: 'poster-collection',
    name: 'Poster Collection',
    year: '2026',
    services: 'Digital Printing',
    previewImage: '/src/assets/images/print_color_craft_1796664314822.jpg',
    description: 'Short-run exhibition posters, art prints, and promotional indoor A1/A2 wall graphics.',
    specs: '250 GSM Coated Art Stock · Vivid CMYK Calibration',
  },
];

export const PRELOADER_FRAMES: string[] = [
  '/src/assets/images/print_flex_machine_1796664312143.jpg',
  '/src/assets/images/print_retail_signage_1796664313261.jpg',
  '/src/assets/images/print_event_backdrop_1796664313566.jpg',
  '/src/assets/images/print_vinyl_stickers_1796664313600.jpg',
  '/src/assets/images/print_led_board_1796664314075.jpg',
  '/src/assets/images/print_color_craft_1796664314822.jpg',
];
