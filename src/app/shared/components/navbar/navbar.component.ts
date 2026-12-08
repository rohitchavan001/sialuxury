import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../../core/services/cart.service';
import { SIA_NAV_STRUCTURE, NavCategory } from '../../../core/data/catalog-structure';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  searchQuery: string = '';
  showSearch: boolean = false;
  showCurrencyMenu: boolean = false;

  navCategories: NavCategory[] = SIA_NAV_STRUCTURE;
  activeMenuId: string | null = null;
  private closeTimer: any = null;

  constructor(public cartService: CartService, private router: Router) {}

  get activeMenu(): NavCategory | undefined {
    if (!this.activeMenuId) return undefined;
    return this.navCategories.find(c => c.id === this.activeMenuId);
  }

  openMenu(id: string): void {
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
    this.activeMenuId = id;
  }

  scheduleCloseMenu(): void {
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
    }
    this.closeTimer = setTimeout(() => {
      this.activeMenuId = null;
    }, 160);
  }

  keepMenuOpen(): void {
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  }

  closeMenuImmediate(): void {
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
    this.activeMenuId = null;
  }

  toggleSidebar(): void {
    this.cartService.isSidebarOpen = !this.cartService.isSidebarOpen;
  }

  toggleCartDrawer(): void {
    this.cartService.isCartDrawerOpen = !this.cartService.isCartDrawerOpen;
  }

  toggleCurrencyMenu(): void {
    this.showCurrencyMenu = !this.showCurrencyMenu;
  }

  selectCurrency(curr: 'INR' | 'USD' | 'EUR'): void {
    this.cartService.setCurrency(curr);
    this.showCurrencyMenu = false;
  }

  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/products'], { queryParams: { q: this.searchQuery.trim() } });
      this.showSearch = false;
    }
  }
}
