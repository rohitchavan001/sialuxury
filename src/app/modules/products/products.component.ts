import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { SIA_NAV_STRUCTURE, NavCategory, OCCASION_FILTERS } from '../../core/data/catalog-structure';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  selectedMenu: string = 'all';
  selectedGarmentType: string = 'All';
  selectedSubcategory: string = 'All';
  selectedGender: string = 'All';
  selectedOccasion: string = 'All';
  selectedSize: string = 'All';
  onlyCustomisable: boolean = false;
  selectedSort: string = 'featured';
  maxPrice: number = 3000;
  searchQuery: string = '';
  isLoading: boolean = false;
  showMobileFilters: boolean = false;
  addedToastProduct: any = null;

  openAccordions: Record<string, boolean> = {
    collection: true,
    garmentType: true,
    subcategory: true,
    occasion: false,
    gender: false,
    size: false,
    price: true,
    customisation: false,
  };

  catalogMenus: { id: string; label: string }[] = [
    { id: 'all', label: 'All Couture' },
    ...SIA_NAV_STRUCTURE.filter(m => m.isCatalogMenu).map(m => ({ id: m.id, label: m.label }))
  ];

  // Legacy category param mapping for Home page & direct links
  private legacyCategoryMap: Record<string, { garmentType?: string; menu?: string }> = {
    lehenga: { garmentType: 'Lehengas' },
    lehengas: { garmentType: 'Lehengas' },
    saree: { garmentType: 'Sarees' },
    sarees: { garmentType: 'Sarees' },
    sherwani: { garmentType: 'Sherwanis' },
    sherwanis: { garmentType: 'Sherwanis' },
    anarkali: { garmentType: 'Suits & Sets' },
    'suits & sets': { garmentType: 'Suits & Sets' },
    gown: { garmentType: 'Gowns' },
    gowns: { garmentType: 'Gowns' },
    bandhgala: { garmentType: 'Bandhgalas' },
    bandhgalas: { garmentType: 'Bandhgalas' },
    fusion: { menu: 'indo-western' },
  };

  constructor(
    public productService: ProductService,
    public cartService: CartService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.selectedMenu = params['menu'] ? params['menu'].toLowerCase() : 'all';
      this.selectedSubcategory = params['sub'] ? params['sub'] : 'All';
      this.selectedGender = params['gender'] ? params['gender'] : 'All';
      this.selectedOccasion = params['occasion'] ? params['occasion'] : 'All';
      this.searchQuery = params['q'] ? params['q'] : '';

      if (params['category'] && params['category'].toLowerCase() !== 'all') {
        const rawCat = params['category'].toLowerCase();
        const mapped = this.legacyCategoryMap[rawCat];
        if (mapped?.garmentType) {
          this.selectedGarmentType = mapped.garmentType;
        } else if (mapped?.menu) {
          this.selectedMenu = mapped.menu;
          this.selectedGarmentType = 'All';
        } else {
          this.selectedGarmentType = params['category'];
        }
      } else {
        this.selectedGarmentType = 'All';
      }

      this.triggerLoadingTransition();
    });
  }

  toggleAccordion(key: string): void {
    this.openAccordions[key] = !this.openAccordions[key];
  }

  get activeMenuConfig(): NavCategory | undefined {
    return SIA_NAV_STRUCTURE.find(m => m.id === this.selectedMenu);
  }

  get activePageTitle(): string {
    if (this.selectedSubcategory !== 'All') return this.selectedSubcategory;
    if (this.selectedGarmentType !== 'All') return this.selectedGarmentType;
    if (this.activeMenuConfig) return this.activeMenuConfig.label;
    return 'All Couture';
  }

  get availableGarmentTypes(): string[] {
    const products = this.productService.getProducts();
    const types = new Set<string>();
    products.forEach(p => {
      if (this.selectedGender !== 'All' && p.gender?.toLowerCase() !== this.selectedGender.toLowerCase()) return;
      if (this.selectedMenu === 'womens-wear' && p.gender !== 'Women') return;
      if (this.selectedMenu === 'mens-wear' && p.gender !== 'Men') return;
      if (p.garmentType) types.add(p.garmentType);
    });
    return ['All', ...Array.from(types)];
  }

  get availableSubcategories(): string[] {
    const products = this.productService.getProducts();
    const allowedByMenu = this.getAllowedSubcategoriesForMenu(this.selectedMenu, this.selectedGarmentType);
    const matching = new Set<string>();

    products.forEach(p => {
      if (!this.matchesMenu(p, this.selectedMenu)) return;
      if (this.selectedGarmentType !== 'All' && p.garmentType?.toLowerCase() !== this.selectedGarmentType.toLowerCase()) return;

      const tags: string[] = [
        ...(p.subcategories || []),
        ...(p.occasions || []),
        ...(p.collections || []),
        ...(p.celebrityTags || [])
      ];

      tags.forEach(t => {
        if (!allowedByMenu || allowedByMenu.has(t.toLowerCase())) {
          matching.add(t);
        }
      });
    });

    if (this.selectedSubcategory !== 'All') {
      matching.add(this.selectedSubcategory);
    }

    return ['All', ...Array.from(matching)];
  }

  get availableOccasions(): string[] {
    const products = this.productService.getProducts();
    const present = new Set<string>();
    products.forEach(p => {
      (p.occasions || []).forEach((occ: string) => present.add(occ));
    });
    return ['All', ...OCCASION_FILTERS.filter(o => present.has(o))];
  }

  get availableSizes(): string[] {
    const products = this.productService.getProducts();
    const sizes = new Set<string>();
    products.forEach(p => {
      (p.sizes || []).forEach((s: string) => sizes.add(s));
    });
    return ['All', ...Array.from(sizes)];
  }

  private getAllowedSubcategoriesForMenu(menuId: string, garmentType: string): Set<string> | null {
    if (menuId === 'all' && garmentType === 'All') return null;
    const set = new Set<string>();

    if (menuId !== 'all') {
      const menu = SIA_NAV_STRUCTURE.find(m => m.id === menuId);
      if (menu?.items) {
        menu.items.forEach(i => set.add(i.label.toLowerCase()));
      }
      if (menu?.groups) {
        menu.groups.forEach(g => {
          if (garmentType === 'All' || g.title.toLowerCase() === garmentType.toLowerCase()) {
            g.items.forEach(i => set.add(i.label.toLowerCase()));
          }
        });
      }
      return set;
    }

    SIA_NAV_STRUCTURE.forEach(m => {
      m.groups?.forEach(g => {
        if (g.title.toLowerCase() === garmentType.toLowerCase()) {
          g.items.forEach(i => set.add(i.label.toLowerCase()));
        }
      });
    });
    return set.size > 0 ? set : null;
  }

  private matchesMenu(p: any, menuId: string): boolean {
    if (!menuId || menuId === 'all') return true;
    switch (menuId) {
      case 'new-arrivals':
        return !!p.isNewArrival;
      case 'womens-wear':
        return p.gender?.toLowerCase() === 'women';
      case 'mens-wear':
        return p.gender?.toLowerCase() === 'men';
      case 'bridal-collection':
        return !!p.isBridal || (p.collections || []).some((c: string) => c.toLowerCase().includes('bridal'));
      case 'indo-western':
        return !!p.isIndoWestern;
      case 'occasion-wear':
        return (p.occasions || []).length > 0;
      case 'celebrity-approved':
        return (p.celebrityTags || []).length > 0;
      case 'designer-collections':
        return (p.collections || []).length > 0;
      default:
        return true;
    }
  }

  get filteredProducts(): any[] {
    let items = this.productService.getProducts();

    if (this.selectedMenu !== 'all') {
      items = items.filter(p => this.matchesMenu(p, this.selectedMenu));
    }

    if (this.selectedGarmentType !== 'All') {
      items = items.filter(p =>
        (p.garmentType && p.garmentType.toLowerCase() === this.selectedGarmentType.toLowerCase()) ||
        (p.category && p.category.toLowerCase() === this.selectedGarmentType.toLowerCase())
      );
    }

    if (this.selectedSubcategory !== 'All') {
      const subLower = this.selectedSubcategory.toLowerCase();
      items = items.filter(p => {
        const allTags: string[] = [
          ...(p.subcategories || []),
          ...(p.occasions || []),
          ...(p.collections || []),
          ...(p.celebrityTags || [])
        ];
        return allTags.some(t => t.toLowerCase() === subLower);
      });
    }

    if (this.selectedGender !== 'All') {
      items = items.filter(p => p.gender?.toLowerCase() === this.selectedGender.toLowerCase());
    }

    if (this.selectedOccasion !== 'All') {
      const occLower = this.selectedOccasion.toLowerCase();
      items = items.filter(p => (p.occasions || []).some((o: string) => o.toLowerCase() === occLower));
    }

    if (this.selectedSize !== 'All') {
      const sizeLower = this.selectedSize.toLowerCase();
      items = items.filter(p => (p.sizes || []).some((s: string) => s.toLowerCase() === sizeLower));
    }

    if (this.onlyCustomisable) {
      items = items.filter(p => !!p.customisationAvailable);
    }

    items = items.filter(p => p.price <= this.maxPrice);

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      items = items.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.garmentType && p.garmentType.toLowerCase().includes(q)) ||
        (p.fabric && p.fabric.toLowerCase().includes(q)) ||
        (p.workStyle && p.workStyle.toLowerCase().includes(q)) ||
        (p.colorFamily && p.colorFamily.toLowerCase().includes(q))
      );
    }

    if (this.selectedSort === 'low-high') {
      items = [...items].sort((a, b) => a.price - b.price);
    } else if (this.selectedSort === 'high-low') {
      items = [...items].sort((a, b) => b.price - a.price);
    } else if (this.selectedSort === 'a-z') {
      items = [...items].sort((a, b) => a.name.localeCompare(b.name));
    } else if (this.selectedSort === 'z-a') {
      items = [...items].sort((a, b) => b.name.localeCompare(a.name));
    } else if (this.selectedSort === 'rating') {
      items = [...items].sort((a, b) => b.rating - a.rating);
    }

    return items;
  }

  get hasActiveFilters(): boolean {
    return (
      this.selectedMenu !== 'all' ||
      this.selectedGarmentType !== 'All' ||
      this.selectedSubcategory !== 'All' ||
      this.selectedGender !== 'All' ||
      this.selectedOccasion !== 'All' ||
      this.selectedSize !== 'All' ||
      this.onlyCustomisable ||
      this.searchQuery.trim() !== '' ||
      this.maxPrice < 3000
    );
  }

  setMenu(menuId: string): void {
    if (this.selectedMenu === menuId) return;
    this.selectedMenu = menuId;
    this.selectedGarmentType = 'All';
    this.selectedSubcategory = 'All';
    this.syncQueryParams();
  }

  setGarmentType(type: string): void {
    this.selectedGarmentType = type;
    this.selectedSubcategory = 'All';
    this.triggerLoadingTransition();
  }

  setSubcategory(sub: string): void {
    this.selectedSubcategory = sub;
    this.triggerLoadingTransition();
  }

  setOccasion(occ: string): void {
    this.selectedOccasion = occ;
    this.triggerLoadingTransition();
  }

  setGender(gender: string): void {
    this.selectedGender = gender;
    this.triggerLoadingTransition();
  }

  setSize(size: string): void {
    this.selectedSize = size;
    this.triggerLoadingTransition();
  }

  onFilterChange(): void {
    this.triggerLoadingTransition();
  }

  private syncQueryParams(): void {
    const queryParams: Record<string, string> = {};
    if (this.selectedMenu !== 'all') queryParams['menu'] = this.selectedMenu;
    this.router.navigate(['/products'], { queryParams });
  }

  triggerLoadingTransition(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
    }, 160);
  }

  resetFilters(): void {
    this.selectedMenu = 'all';
    this.selectedGarmentType = 'All';
    this.selectedSubcategory = 'All';
    this.selectedGender = 'All';
    this.selectedOccasion = 'All';
    this.selectedSize = 'All';
    this.onlyCustomisable = false;
    this.selectedSort = 'featured';
    this.maxPrice = 3000;
    this.searchQuery = '';
    this.router.navigate(['/products']);
    this.triggerLoadingTransition();
  }

  addToCart(product: any, event?: Event): void {
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }
    this.cartService.addToCart(product, product.sizes ? product.sizes[0] : 'M');
    this.addedToastProduct = product;
    setTimeout(() => {
      this.addedToastProduct = null;
    }, 2500);
  }

  toggleWishlist(id: number, event?: Event): void {
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }
    this.cartService.toggleWishlist(id);
  }
}
