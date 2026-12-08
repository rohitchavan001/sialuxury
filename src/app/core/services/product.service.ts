import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  // Master Array of Product Objects - directly loaded without model files
  products: any[] = [
    {
      id: 1,
      name: 'Noor Jahan Zari Bridal Lehenga',
      subtitle: 'Hand-embroidered zardozi on crimson silk velvet',
      category: 'Lehenga',
      gender: 'Women',
      garmentType: 'Lehengas',
      subcategories: ['Bridal Lehengas', 'Designer Lehengas', 'Wedding Ceremony Outfits', 'Bridal Trousseau', 'Custom Bridal Designs', 'New Bridal Designs'],
      occasions: ['Wedding Wear', 'Reception Wear', 'Trousseau Wear'],
      collections: ['The Bridal Edit', 'The Royal Heritage Collection', 'The Signature Collection'],
      celebrityTags: ['Wedding & Celebrity Bridal Looks', 'Celebrity-Inspired Looks'],
      isNewArrival: true,
      isBridal: true,
      isIndoWestern: false,
      workStyle: 'Zardozi & Dabka',
      customisationAvailable: true,
      colorFamily: 'Crimson',
      price: 2450,
      originalPrice: 2800,
      rating: 4.9,
      reviewsCount: 48,
      image: 'assets/categories/lehenga.png',
      gallery: [
        'assets/categories/lehenga.png',
        'assets/thebeauty.png',
        'assets/thebeauty1.png'
      ],
      description: 'The Noor Jahan Bridal Lehenga is an ode to regal Mughal craftsmanship. Handcrafted with authentic zardozi, dabka, and shimmering gota patti on pure crimson silk velvet with an organza double veil.',
      fabric: 'Pure Silk Velvet & Organza Dupatta',
      color: 'Crimson Vermillion',
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
      inStock: true,
      badge: 'BESTSELLER',
      isFeatured: true
    },
    {
      id: 2,
      name: 'Gulmohar Kanjivaram Silk Saree',
      subtitle: 'Pure mulberry silk with 24k gold woven border',
      category: 'Saree',
      gender: 'Women',
      garmentType: 'Sarees',
      subcategories: ['Bridal Sarees', 'Designer Sarees', 'Festive Sarees', "Latest Women's Designs"],
      occasions: ['Wedding Wear', 'Festive Wear', 'Wedding Guest Wear', 'Trousseau Wear'],
      collections: ['The Royal Heritage Collection', 'The Festive Edit', 'The Bridal Edit'],
      celebrityTags: ['Celebrity Festive Looks'],
      isNewArrival: true,
      isBridal: true,
      isIndoWestern: false,
      workStyle: '24K Gold Zari Weave',
      customisationAvailable: true,
      colorFamily: 'Emerald & Gold',
      price: 1150,
      originalPrice: 1350,
      rating: 5.0,
      reviewsCount: 32,
      image: 'assets/categories/Saree.png',
      gallery: [
        'assets/categories/Saree.png',
        'assets/categories/lehenga.png'
      ],
      description: 'Woven over 45 painstaking days in Kanchipuram, featuring opulent temple borders interwoven with 24-karat gold dipped zari and intricate peacock motifs.',
      fabric: '100% Pure Mulberry Silk & Gold Zari',
      color: 'Emerald & Royal Gold',
      sizes: ['Free Size'],
      inStock: true,
      badge: 'NEW',
      isFeatured: true
    },
    {
      id: 3,
      name: 'Raja Man Singh Royal Sherwani',
      subtitle: 'Raw silk sherwani with tonal resham embroidery',
      category: 'Sherwani',
      gender: 'Men',
      garmentType: 'Sherwanis',
      subcategories: ['Wedding Sherwanis', 'Designer Sherwanis', "Latest Men's Designs"],
      occasions: ['Wedding Wear', 'Engagement Wear', 'Reception Wear'],
      collections: ['The Royal Heritage Collection', 'The Bridal Edit', 'The Signature Collection'],
      celebrityTags: ['Wedding & Celebrity Bridal Looks'],
      isNewArrival: true,
      isBridal: true,
      isIndoWestern: false,
      workStyle: 'Tonal Resham Embroidery',
      customisationAvailable: true,
      colorFamily: 'Ivory & Champagne',
      price: 1850,
      originalPrice: 2100,
      rating: 4.8,
      reviewsCount: 26,
      image: 'assets/categories/Sherwani.png',
      gallery: [
        'assets/categories/Sherwani.png',
        'assets/categories/kurta.png'
      ],
      description: 'Impeccable bespoke craftsmanship for the contemporary groom. Handcrafted in ivory matka raw silk accented with handcrafted mother-of-pearl buttons and matching stole.',
      fabric: 'Raw Matka Silk & Chanderi Stole',
      color: 'Ivory Champagne',
      sizes: ['38', '40', '42', '44', '46', 'Bespoke'],
      inStock: true,
      badge: 'LIMITED',
      isFeatured: true
    },
    {
      id: 4,
      name: 'Chandni Ivory Floor-Length Anarkali',
      subtitle: 'Georgette silhouette with cascading mirror work',
      category: 'Anarkali',
      gender: 'Women',
      garmentType: 'Suits & Sets',
      subcategories: ['Anarkali Suits', 'Festive Lehengas', 'Mehendi Outfits', 'Sangeet Outfits', 'Indo-Western Suits'],
      occasions: ['Sangeet Wear', 'Mehendi Wear', 'Festive Wear', 'Bridesmaid Wear', 'Wedding Guest Wear'],
      collections: ['The Pastel Collection', 'The Festive Edit', 'The Wedding Guest Edit'],
      celebrityTags: ['Celebrity-Inspired Looks', 'Celebrity Style Edit'],
      isNewArrival: false,
      isBridal: false,
      isIndoWestern: true,
      workStyle: 'Mirror & Thread Work',
      customisationAvailable: true,
      colorFamily: 'Ivory & Pearl',
      price: 920,
      originalPrice: 1100,
      rating: 4.7,
      reviewsCount: 19,
      image: 'assets/categories/Fusion.png',
      gallery: [
        'assets/categories/Fusion.png',
        'assets/thebeauty1.png'
      ],
      description: 'Featuring 48 kalis in flowy French georgette, embellished with delicate mirror and thread embroidery that catches the light from every angle.',
      fabric: 'French Viscose Georgette',
      color: 'Pearl Moonstone',
      sizes: ['S', 'M', 'L', 'XL'],
      inStock: true,
      badge: 'SALE',
      isFeatured: false
    },
    {
      id: 5,
      name: 'Aura Velvet Tuxedo & Bandhgala',
      subtitle: 'Midnight velvet jacket with gilded metallic piping',
      category: 'Sherwani',
      gender: 'Men',
      garmentType: 'Bandhgalas',
      subcategories: ['Designer Bandhgalas', 'Classic Bandhgalas', 'Indo-Western Sets', 'Indo-Western Sherwanis', 'Wedding Jackets', "Latest Men's Designs"],
      occasions: ['Cocktail Wear', 'Reception Wear', 'Party Wear', 'Engagement Wear'],
      collections: ['The Contemporary Collection', 'The Signature Collection'],
      celebrityTags: ['Red Carpet Looks', 'Celebrity Style Edit'],
      isNewArrival: true,
      isBridal: false,
      isIndoWestern: true,
      workStyle: 'Gilded Metallic Piping',
      customisationAvailable: true,
      colorFamily: 'Midnight Black',
      price: 1390,
      originalPrice: 1600,
      rating: 4.9,
      reviewsCount: 22,
      image: 'assets/categories/kurta.png',
      gallery: [
        'assets/categories/kurta.png'
      ],
      description: 'Sculpted structured silhouette tailored in Italian midnight velvet with hand-laid metallic piping and jewel buttons.',
      fabric: 'Italian Silk Velvet',
      color: 'Midnight Obsidian',
      sizes: ['38', '40', '42', '44'],
      inStock: true,
      badge: 'NEW',
      isFeatured: false
    },
    {
      id: 6,
      name: 'Meenakari Rose Gold Gown',
      subtitle: 'Couture ballgown with structured corset bodice',
      category: 'Gown',
      gender: 'Women',
      garmentType: 'Gowns',
      subcategories: ['Bridal Gowns', 'Reception Gowns', 'Designer Gowns', 'Evening Gowns', 'Contemporary Gowns', 'Cape Gowns', 'Engagement Outfits', 'Reception Outfits', 'New Indo-Western Designs'],
      occasions: ['Reception Wear', 'Cocktail Wear', 'Engagement Wear', 'Party Wear'],
      collections: ['The Pastel Collection', 'The Contemporary Collection', 'The Bridal Edit'],
      celebrityTags: ['Red Carpet Looks', 'Celebrity-Worn Designs', 'Celebrity Style Edit'],
      isNewArrival: true,
      isBridal: true,
      isIndoWestern: true,
      workStyle: 'Crystal & Metal Thread',
      customisationAvailable: true,
      colorFamily: 'Rose Gold',
      price: 1780,
      originalPrice: 2050,
      rating: 4.9,
      reviewsCount: 38,
      image: 'assets/categories/Gown.png',
      gallery: [
        'assets/categories/Gown.png'
      ],
      description: 'Dramatic architectural gown with cascading tulle skirt, hand-beaded with Austrian crystals and rose gold metal wires.',
      fabric: 'Micro Tulle & Silk Satin',
      color: 'Rose Gold Champagne',
      sizes: ['XS', 'S', 'M', 'L'],
      inStock: true,
      badge: 'BESTSELLER',
      isFeatured: true
    },
    {
      id: 7,
      name: 'Surya Banarasi Brocade Lehenga',
      subtitle: 'Pure gold brocade with antique marodi handwork',
      category: 'Lehenga',
      gender: 'Women',
      garmentType: 'Lehengas',
      subcategories: ['Bridal Lehengas', 'Festive Lehengas', 'Party Wear Lehengas', 'Haldi Outfits', 'Sangeet Outfits', 'Bridesmaid Outfits'],
      occasions: ['Haldi Wear', 'Sangeet Wear', 'Festive Wear', 'Wedding Wear', 'Bridesmaid Wear'],
      collections: ['The Royal Heritage Collection', 'The Festive Edit', 'The Bridal Edit'],
      celebrityTags: ['Celebrity Festive Looks', 'Celebrity-Inspired Looks'],
      isNewArrival: false,
      isBridal: true,
      isIndoWestern: false,
      workStyle: 'Antique Marodi Handwork',
      customisationAvailable: true,
      colorFamily: 'Amber Gold',
      price: 2100,
      originalPrice: 2400,
      rating: 4.8,
      reviewsCount: 15,
      image: 'assets/thebeauty.png',
      gallery: [
        'assets/thebeauty.png'
      ],
      description: 'Heirloom quality bridal wear woven in Varanasi with antique gold threads, framed with hand-stitched borders and a tissue dupatta.',
      fabric: 'Pure Katan Banarasi Silk',
      color: 'Gilded Amber Gold',
      sizes: ['S', 'M', 'L', 'Custom'],
      inStock: true,
      badge: 'LIMITED',
      isFeatured: false
    },
    {
      id: 8,
      name: 'Niloufer Chanderi Tissue Saree',
      subtitle: 'Whisper-light metallic tissue with scalloped border',
      category: 'Saree',
      gender: 'Women',
      garmentType: 'Sarees',
      subcategories: ['Designer Sarees', 'Party Wear Sarees', 'Pre-Draped Sarees', 'Draped Sarees', 'Lightweight Lehengas', "Latest Women's Designs"],
      occasions: ['Party Wear', 'Cocktail Wear', 'Wedding Guest Wear', 'Festive Wear'],
      collections: ['The Pastel Collection', 'The Wedding Guest Edit', 'The Contemporary Collection'],
      celebrityTags: ['Celebrity Style Edit', 'Celebrity-Inspired Looks'],
      isNewArrival: true,
      isBridal: false,
      isIndoWestern: true,
      workStyle: 'Scalloped Cutwork & Vines',
      customisationAvailable: false,
      colorFamily: 'Platinum Silver',
      price: 880,
      originalPrice: 990,
      rating: 4.9,
      reviewsCount: 41,
      image: 'assets/thebeauty1.png',
      gallery: [
        'assets/thebeauty1.png'
      ],
      description: 'Effortlessly graceful sheer tissue saree with cutwork scalloped borders and hand-embroidered floral vines.',
      fabric: 'Chanderi Metallic Tissue',
      color: 'Liquid Platinum',
      sizes: ['Free Size'],
      inStock: true,
      badge: 'NEW',
      isFeatured: false
    }
  ];

  categories: any[] = [
    {
      id: 'lehenga',
      name: 'Bridal Lehengas',
      tagline: 'Hand-embroidered heirlooms for the bride',
      image: 'assets/categories/lehenga.png',
      itemCount: 24
    },
    {
      id: 'saree',
      name: 'Couture Sarees',
      tagline: 'Pure Kanjivaram & Banarasi weaves',
      image: 'assets/categories/Saree.png',
      itemCount: 38
    },
    {
      id: 'sherwani',
      name: 'Royal Menswear',
      tagline: 'Regal Sherwanis & Bandhgalas',
      image: 'assets/categories/Sherwani.png',
      itemCount: 19
    },
    {
      id: 'gown',
      name: 'Evening Gowns',
      tagline: 'Sculpted silhouettes for celebrations',
      image: 'assets/categories/Gown.png',
      itemCount: 16
    }
  ];

  // Direct short getters
  getProducts(): any[] {
    return this.products;
  }

  getProductById(id: number): any {
    return this.products.find(p => p.id === id);
  }

  getProductsByCategory(cat: string): any[] {
    if (!cat || cat === 'All') return this.products;
    return this.products.filter(p => p.category.toLowerCase() === cat.toLowerCase());
  }

  getCategories(): any[] {
    return this.categories;
  }

  getFeaturedProducts(): any[] {
    return this.products.filter(p => p.isFeatured);
  }
}
