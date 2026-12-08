export interface NavSubItem {
  label: string;
  queryParams?: Record<string, string>;
  route?: string;
  externalUrl?: string;
  fragment?: string;
}

export interface NavGroup {
  title: string;
  queryParams?: Record<string, string>;
  route?: string;
  items: NavSubItem[];
}

export interface NavCategory {
  id: string;
  label: string;
  shortLabel?: string;
  route: string;
  queryParams?: Record<string, string>;
  isCatalogMenu?: boolean;
  note?: string;
  groups?: NavGroup[];
  items?: NavSubItem[];
}

export const SIA_NAV_STRUCTURE: NavCategory[] = [
  {
    id: 'new-arrivals',
    label: 'NEW ARRIVALS',
    route: '/products',
    queryParams: { menu: 'new-arrivals' },
    isCatalogMenu: true,
    items: [
      { label: "Latest Women's Designs", route: '/products', queryParams: { menu: 'new-arrivals', sub: "Latest Women's Designs" } },
      { label: "Latest Men's Designs", route: '/products', queryParams: { menu: 'new-arrivals', sub: "Latest Men's Designs" } },
      { label: 'New Bridal Designs', route: '/products', queryParams: { menu: 'new-arrivals', sub: 'New Bridal Designs' } },
      { label: 'New Indo-Western Designs', route: '/products', queryParams: { menu: 'new-arrivals', sub: 'New Indo-Western Designs' } },
    ],
  },
  {
    id: 'womens-wear',
    label: "WOMEN'S WEAR",
    route: '/products',
    queryParams: { menu: 'womens-wear' },
    isCatalogMenu: true,
    groups: [
      {
        title: 'Lehengas',
        route: '/products',
        queryParams: { menu: 'womens-wear', category: 'Lehengas' },
        items: [
          { label: 'Bridal Lehengas', route: '/products', queryParams: { menu: 'womens-wear', category: 'Lehengas', sub: 'Bridal Lehengas' } },
          { label: 'Designer Lehengas', route: '/products', queryParams: { menu: 'womens-wear', category: 'Lehengas', sub: 'Designer Lehengas' } },
          { label: 'Party Wear Lehengas', route: '/products', queryParams: { menu: 'womens-wear', category: 'Lehengas', sub: 'Party Wear Lehengas' } },
          { label: 'Festive Lehengas', route: '/products', queryParams: { menu: 'womens-wear', category: 'Lehengas', sub: 'Festive Lehengas' } },
          { label: 'Lightweight Lehengas', route: '/products', queryParams: { menu: 'womens-wear', category: 'Lehengas', sub: 'Lightweight Lehengas' } },
        ],
      },
      {
        title: 'Sarees',
        route: '/products',
        queryParams: { menu: 'womens-wear', category: 'Sarees' },
        items: [
          { label: 'Bridal Sarees', route: '/products', queryParams: { menu: 'womens-wear', category: 'Sarees', sub: 'Bridal Sarees' } },
          { label: 'Designer Sarees', route: '/products', queryParams: { menu: 'womens-wear', category: 'Sarees', sub: 'Designer Sarees' } },
          { label: 'Party Wear Sarees', route: '/products', queryParams: { menu: 'womens-wear', category: 'Sarees', sub: 'Party Wear Sarees' } },
          { label: 'Festive Sarees', route: '/products', queryParams: { menu: 'womens-wear', category: 'Sarees', sub: 'Festive Sarees' } },
          { label: 'Pre-Draped Sarees', route: '/products', queryParams: { menu: 'womens-wear', category: 'Sarees', sub: 'Pre-Draped Sarees' } },
        ],
      },
      {
        title: 'Suits & Sets',
        route: '/products',
        queryParams: { menu: 'womens-wear', category: 'Suits & Sets' },
        items: [
          { label: 'Anarkali Suits', route: '/products', queryParams: { menu: 'womens-wear', category: 'Suits & Sets', sub: 'Anarkali Suits' } },
          { label: 'Straight Suits', route: '/products', queryParams: { menu: 'womens-wear', category: 'Suits & Sets', sub: 'Straight Suits' } },
          { label: 'Sharara Sets', route: '/products', queryParams: { menu: 'womens-wear', category: 'Suits & Sets', sub: 'Sharara Sets' } },
          { label: 'Gharara Sets', route: '/products', queryParams: { menu: 'womens-wear', category: 'Suits & Sets', sub: 'Gharara Sets' } },
          { label: 'Palazzo Suits', route: '/products', queryParams: { menu: 'womens-wear', category: 'Suits & Sets', sub: 'Palazzo Suits' } },
          { label: 'Punjabi Suits', route: '/products', queryParams: { menu: 'womens-wear', category: 'Suits & Sets', sub: 'Punjabi Suits' } },
        ],
      },
      {
        title: 'Gowns',
        route: '/products',
        queryParams: { menu: 'womens-wear', category: 'Gowns' },
        items: [
          { label: 'Bridal Gowns', route: '/products', queryParams: { menu: 'womens-wear', category: 'Gowns', sub: 'Bridal Gowns' } },
          { label: 'Reception Gowns', route: '/products', queryParams: { menu: 'womens-wear', category: 'Gowns', sub: 'Reception Gowns' } },
          { label: 'Designer Gowns', route: '/products', queryParams: { menu: 'womens-wear', category: 'Gowns', sub: 'Designer Gowns' } },
          { label: 'Evening Gowns', route: '/products', queryParams: { menu: 'womens-wear', category: 'Gowns', sub: 'Evening Gowns' } },
        ],
      },
      {
        title: 'Kurtas & Tunics',
        route: '/products',
        queryParams: { menu: 'womens-wear', category: 'Kurtas & Tunics' },
        items: [
          { label: 'Designer Kurtas', route: '/products', queryParams: { menu: 'womens-wear', category: 'Kurtas & Tunics', sub: 'Designer Kurtas' } },
          { label: 'Kurta Sets', route: '/products', queryParams: { menu: 'womens-wear', category: 'Kurtas & Tunics', sub: 'Kurta Sets' } },
          { label: 'Festive Kurtas', route: '/products', queryParams: { menu: 'womens-wear', category: 'Kurtas & Tunics', sub: 'Festive Kurtas' } },
        ],
      },
      {
        title: 'Skirts & Separates',
        route: '/products',
        queryParams: { menu: 'womens-wear', category: 'Skirts & Separates' },
        items: [
          { label: 'Designer Skirts', route: '/products', queryParams: { menu: 'womens-wear', category: 'Skirts & Separates', sub: 'Designer Skirts' } },
          { label: 'Crop Tops', route: '/products', queryParams: { menu: 'womens-wear', category: 'Skirts & Separates', sub: 'Crop Tops' } },
          { label: 'Designer Blouses', route: '/products', queryParams: { menu: 'womens-wear', category: 'Skirts & Separates', sub: 'Designer Blouses' } },
          { label: 'Designer Dupattas', route: '/products', queryParams: { menu: 'womens-wear', category: 'Skirts & Separates', sub: 'Designer Dupattas' } },
        ],
      },
      {
        title: 'Co-ord Sets',
        route: '/products',
        queryParams: { menu: 'womens-wear', category: 'Co-ord Sets' },
        items: [
          { label: 'Ethnic Co-ord Sets', route: '/products', queryParams: { menu: 'womens-wear', category: 'Co-ord Sets', sub: 'Ethnic Co-ord Sets' } },
          { label: 'Festive Co-ord Sets', route: '/products', queryParams: { menu: 'womens-wear', category: 'Co-ord Sets', sub: 'Festive Co-ord Sets' } },
          { label: 'Contemporary Co-ord Sets', route: '/products', queryParams: { menu: 'womens-wear', category: 'Co-ord Sets', sub: 'Contemporary Co-ord Sets' } },
        ],
      },
    ],
  },
  {
    id: 'mens-wear',
    label: "MEN'S WEAR",
    route: '/products',
    queryParams: { menu: 'mens-wear' },
    isCatalogMenu: true,
    groups: [
      {
        title: 'Sherwanis',
        route: '/products',
        queryParams: { menu: 'mens-wear', category: 'Sherwanis' },
        items: [
          { label: 'Wedding Sherwanis', route: '/products', queryParams: { menu: 'mens-wear', category: 'Sherwanis', sub: 'Wedding Sherwanis' } },
          { label: 'Designer Sherwanis', route: '/products', queryParams: { menu: 'mens-wear', category: 'Sherwanis', sub: 'Designer Sherwanis' } },
          { label: 'Indo-Western Sherwanis', route: '/products', queryParams: { menu: 'mens-wear', category: 'Sherwanis', sub: 'Indo-Western Sherwanis' } },
        ],
      },
      {
        title: 'Kurta Sets',
        route: '/products',
        queryParams: { menu: 'mens-wear', category: 'Kurta Sets' },
        items: [
          { label: 'Traditional Kurta Sets', route: '/products', queryParams: { menu: 'mens-wear', category: 'Kurta Sets', sub: 'Traditional Kurta Sets' } },
          { label: 'Festive Kurta Sets', route: '/products', queryParams: { menu: 'mens-wear', category: 'Kurta Sets', sub: 'Festive Kurta Sets' } },
          { label: 'Wedding Kurta Sets', route: '/products', queryParams: { menu: 'mens-wear', category: 'Kurta Sets', sub: 'Wedding Kurta Sets' } },
        ],
      },
      {
        title: 'Bandhgalas',
        route: '/products',
        queryParams: { menu: 'mens-wear', category: 'Bandhgalas' },
        items: [
          { label: 'Classic Bandhgalas', route: '/products', queryParams: { menu: 'mens-wear', category: 'Bandhgalas', sub: 'Classic Bandhgalas' } },
          { label: 'Designer Bandhgalas', route: '/products', queryParams: { menu: 'mens-wear', category: 'Bandhgalas', sub: 'Designer Bandhgalas' } },
        ],
      },
      {
        title: 'Indo-Western',
        route: '/products',
        queryParams: { menu: 'mens-wear', category: 'Indo-Western' },
        items: [
          { label: 'Indo-Western Sets', route: '/products', queryParams: { menu: 'mens-wear', category: 'Indo-Western', sub: 'Indo-Western Sets' } },
          { label: 'Designer Fusion Wear', route: '/products', queryParams: { menu: 'mens-wear', category: 'Indo-Western', sub: 'Designer Fusion Wear' } },
        ],
      },
      {
        title: 'Jackets',
        route: '/products',
        queryParams: { menu: 'mens-wear', category: 'Jackets' },
        items: [
          { label: 'Nehru Jackets', route: '/products', queryParams: { menu: 'mens-wear', category: 'Jackets', sub: 'Nehru Jackets' } },
          { label: 'Embroidered Jackets', route: '/products', queryParams: { menu: 'mens-wear', category: 'Jackets', sub: 'Embroidered Jackets' } },
          { label: 'Wedding Jackets', route: '/products', queryParams: { menu: 'mens-wear', category: 'Jackets', sub: 'Wedding Jackets' } },
        ],
      },
      {
        title: 'Accessories',
        route: '/products',
        queryParams: { menu: 'mens-wear', category: 'Accessories' },
        items: [
          { label: 'Stoles', route: '/products', queryParams: { menu: 'mens-wear', category: 'Accessories', sub: 'Stoles' } },
          { label: 'Safas / Turbans', route: '/products', queryParams: { menu: 'mens-wear', category: 'Accessories', sub: 'Safas / Turbans' } },
          { label: 'Pocket Squares', route: '/products', queryParams: { menu: 'mens-wear', category: 'Accessories', sub: 'Pocket Squares' } },
        ],
      },
    ],
  },
  {
    id: 'bridal-collection',
    label: 'BRIDAL COLLECTION',
    shortLabel: 'BRIDAL',
    route: '/products',
    queryParams: { menu: 'bridal-collection' },
    isCatalogMenu: true,
    items: [
      { label: 'Bridal Lehengas', route: '/products', queryParams: { menu: 'bridal-collection', sub: 'Bridal Lehengas' } },
      { label: 'Bridal Sarees', route: '/products', queryParams: { menu: 'bridal-collection', sub: 'Bridal Sarees' } },
      { label: 'Bridal Gowns', route: '/products', queryParams: { menu: 'bridal-collection', sub: 'Bridal Gowns' } },
      { label: 'Engagement Outfits', route: '/products', queryParams: { menu: 'bridal-collection', sub: 'Engagement Outfits' } },
      { label: 'Reception Outfits', route: '/products', queryParams: { menu: 'bridal-collection', sub: 'Reception Outfits' } },
      { label: 'Mehendi Outfits', route: '/products', queryParams: { menu: 'bridal-collection', sub: 'Mehendi Outfits' } },
      { label: 'Haldi Outfits', route: '/products', queryParams: { menu: 'bridal-collection', sub: 'Haldi Outfits' } },
      { label: 'Sangeet Outfits', route: '/products', queryParams: { menu: 'bridal-collection', sub: 'Sangeet Outfits' } },
      { label: 'Wedding Ceremony Outfits', route: '/products', queryParams: { menu: 'bridal-collection', sub: 'Wedding Ceremony Outfits' } },
      { label: 'Bridal Trousseau', route: '/products', queryParams: { menu: 'bridal-collection', sub: 'Bridal Trousseau' } },
      { label: 'Bridesmaid Outfits', route: '/products', queryParams: { menu: 'bridal-collection', sub: 'Bridesmaid Outfits' } },
      { label: 'Custom Bridal Designs', route: '/products', queryParams: { menu: 'bridal-collection', sub: 'Custom Bridal Designs' } },
    ],
  },
  {
    id: 'indo-western',
    label: 'INDO-WESTERN',
    route: '/products',
    queryParams: { menu: 'indo-western' },
    isCatalogMenu: true,
    items: [
      { label: 'Fusion Lehengas', route: '/products', queryParams: { menu: 'indo-western', sub: 'Fusion Lehengas' } },
      { label: 'Draped Sarees', route: '/products', queryParams: { menu: 'indo-western', sub: 'Draped Sarees' } },
      { label: 'Saree Gowns', route: '/products', queryParams: { menu: 'indo-western', sub: 'Saree Gowns' } },
      { label: 'Cape Lehengas', route: '/products', queryParams: { menu: 'indo-western', sub: 'Cape Lehengas' } },
      { label: 'Cape Gowns', route: '/products', queryParams: { menu: 'indo-western', sub: 'Cape Gowns' } },
      { label: 'Contemporary Gowns', route: '/products', queryParams: { menu: 'indo-western', sub: 'Contemporary Gowns' } },
      { label: 'Fusion Co-ord Sets', route: '/products', queryParams: { menu: 'indo-western', sub: 'Fusion Co-ord Sets' } },
      { label: 'Contemporary Skirt Sets', route: '/products', queryParams: { menu: 'indo-western', sub: 'Contemporary Skirt Sets' } },
      { label: 'Indo-Western Suits', route: '/products', queryParams: { menu: 'indo-western', sub: 'Indo-Western Suits' } },
      { label: 'Designer Fusion Separates', route: '/products', queryParams: { menu: 'indo-western', sub: 'Designer Fusion Separates' } },
    ],
  },
  {
    id: 'occasion-wear',
    label: 'OCCASION WEAR',
    shortLabel: 'OCCASION',
    route: '/products',
    queryParams: { menu: 'occasion-wear' },
    isCatalogMenu: true,
    items: [
      { label: 'Wedding Wear', route: '/products', queryParams: { menu: 'occasion-wear', sub: 'Wedding Wear' } },
      { label: 'Engagement Wear', route: '/products', queryParams: { menu: 'occasion-wear', sub: 'Engagement Wear' } },
      { label: 'Reception Wear', route: '/products', queryParams: { menu: 'occasion-wear', sub: 'Reception Wear' } },
      { label: 'Mehendi Wear', route: '/products', queryParams: { menu: 'occasion-wear', sub: 'Mehendi Wear' } },
      { label: 'Haldi Wear', route: '/products', queryParams: { menu: 'occasion-wear', sub: 'Haldi Wear' } },
      { label: 'Sangeet Wear', route: '/products', queryParams: { menu: 'occasion-wear', sub: 'Sangeet Wear' } },
      { label: 'Festive Wear', route: '/products', queryParams: { menu: 'occasion-wear', sub: 'Festive Wear' } },
      { label: 'Party Wear', route: '/products', queryParams: { menu: 'occasion-wear', sub: 'Party Wear' } },
      { label: 'Wedding Guest Wear', route: '/products', queryParams: { menu: 'occasion-wear', sub: 'Wedding Guest Wear' } },
      { label: 'Bridesmaid Wear', route: '/products', queryParams: { menu: 'occasion-wear', sub: 'Bridesmaid Wear' } },
      { label: 'Cocktail Wear', route: '/products', queryParams: { menu: 'occasion-wear', sub: 'Cocktail Wear' } },
      { label: 'Trousseau Wear', route: '/products', queryParams: { menu: 'occasion-wear', sub: 'Trousseau Wear' } },
    ],
  },
  {
    id: 'celebrity-approved',
    label: 'CELEBRITY APPROVED',
    shortLabel: 'CELEBRITY',
    route: '/products',
    queryParams: { menu: 'celebrity-approved' },
    isCatalogMenu: true,
    note: 'Inspired designs are curated separately from verified celebrity-worn pieces.',
    items: [
      { label: 'Celebrity-Inspired Looks', route: '/products', queryParams: { menu: 'celebrity-approved', sub: 'Celebrity-Inspired Looks' } },
      { label: 'Celebrity-Worn Designs', route: '/products', queryParams: { menu: 'celebrity-approved', sub: 'Celebrity-Worn Designs' } },
      { label: 'Red Carpet Looks', route: '/products', queryParams: { menu: 'celebrity-approved', sub: 'Red Carpet Looks' } },
      { label: 'Wedding & Celebrity Bridal Looks', route: '/products', queryParams: { menu: 'celebrity-approved', sub: 'Wedding & Celebrity Bridal Looks' } },
      { label: 'Celebrity Festive Looks', route: '/products', queryParams: { menu: 'celebrity-approved', sub: 'Celebrity Festive Looks' } },
      { label: 'Celebrity Style Edit', route: '/products', queryParams: { menu: 'celebrity-approved', sub: 'Celebrity Style Edit' } },
    ],
  },
  {
    id: 'designer-collections',
    label: 'DESIGNER COLLECTIONS',
    shortLabel: 'COLLECTIONS',
    route: '/products',
    queryParams: { menu: 'designer-collections' },
    isCatalogMenu: true,
    items: [
      { label: 'The Bridal Edit', route: '/products', queryParams: { menu: 'designer-collections', sub: 'The Bridal Edit' } },
      { label: 'The Pastel Collection', route: '/products', queryParams: { menu: 'designer-collections', sub: 'The Pastel Collection' } },
      { label: 'The Royal Heritage Collection', route: '/products', queryParams: { menu: 'designer-collections', sub: 'The Royal Heritage Collection' } },
      { label: 'The Festive Edit', route: '/products', queryParams: { menu: 'designer-collections', sub: 'The Festive Edit' } },
      { label: 'The Contemporary Collection', route: '/products', queryParams: { menu: 'designer-collections', sub: 'The Contemporary Collection' } },
      { label: 'The Wedding Guest Edit', route: '/products', queryParams: { menu: 'designer-collections', sub: 'The Wedding Guest Edit' } },
      { label: 'The Signature Collection', route: '/products', queryParams: { menu: 'designer-collections', sub: 'The Signature Collection' } },
    ],
  },
  {
    id: 'sia-bridal-edit',
    label: 'THE SIA BRIDAL EDIT',
    shortLabel: 'BRIDAL EDIT',
    route: '/about',
    queryParams: { section: 'bridal-edit' },
    items: [
      { label: 'About The Sia Bridal Edit', route: '/about', queryParams: { section: 'bridal-edit' } },
      { label: 'Personal Bridal Styling', route: '/about', queryParams: { section: 'personal-styling' } },
      { label: 'Custom Bridal Design', route: '/products', queryParams: { menu: 'bridal-collection', sub: 'Custom Bridal Designs' } },
      { label: 'How It Works', route: '/about', queryParams: { section: 'how-it-works' } },
      { label: 'Bridal Styling Questionnaire', route: '/about', queryParams: { section: 'questionnaire' } },
      { label: 'Book a Consultation', externalUrl: 'https://wa.me/919987504308?text=Hello%20SIA%20LUXURY,%20I%20would%20like%20to%20book%20a%20Bridal%20Styling%20Consultation.' },
    ],
  },
  {
    id: 'our-story',
    label: 'OUR STORY',
    route: '/about',
    items: [
      { label: 'About Sia Luxury', route: '/about' },
      { label: 'Our Design Philosophy', route: '/about', queryParams: { section: 'philosophy' } },
      { label: 'Craftsmanship', route: '/about', queryParams: { section: 'craftsmanship' } },
      { label: 'Customisation Process', route: '/about', queryParams: { section: 'customisation' } },
    ],
  },
  {
    id: 'contact',
    label: 'CONTACT',
    route: '/about',
    queryParams: { section: 'contact' },
    items: [
      { label: 'Contact Information', route: '/about', queryParams: { section: 'contact' } },
      { label: 'WhatsApp Enquiry', externalUrl: 'https://wa.me/919987504308?text=Hello%20SIA%20LUXURY,%20I%20have%20an%20enquiry%20about%20your%20couture%20collection.' },
      { label: 'Book a Consultation', externalUrl: 'https://wa.me/919987504308?text=Hello%20SIA%20LUXURY,%20I%20would%20like%20to%20book%20an%20atelier%20consultation.' },
      { label: 'General Enquiry Form', route: '/about', queryParams: { section: 'enquiry' } },
    ],
  },
];

export const OCCASION_FILTERS: string[] = [
  'Wedding Wear',
  'Engagement Wear',
  'Reception Wear',
  'Mehendi Wear',
  'Haldi Wear',
  'Sangeet Wear',
  'Festive Wear',
  'Party Wear',
  'Wedding Guest Wear',
  'Bridesmaid Wear',
  'Cocktail Wear',
  'Trousseau Wear',
];
