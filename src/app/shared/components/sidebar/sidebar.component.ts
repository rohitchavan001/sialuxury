import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { SIA_NAV_STRUCTURE, NavCategory } from '../../../core/data/catalog-structure';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  navCategories: NavCategory[] = SIA_NAV_STRUCTURE;
  expandedCategoryId: string | null = 'womens-wear';
  expandedGroupKey: string | null = null;

  constructor(public cartService: CartService) {}

  toggleCategory(id: string): void {
    this.expandedCategoryId = this.expandedCategoryId === id ? null : id;
    this.expandedGroupKey = null;
  }

  toggleGroup(catId: string, groupTitle: string): void {
    const key = `${catId}:${groupTitle}`;
    this.expandedGroupKey = this.expandedGroupKey === key ? null : key;
  }

  isGroupExpanded(catId: string, groupTitle: string): boolean {
    return this.expandedGroupKey === `${catId}:${groupTitle}`;
  }

  close(): void {
    this.cartService.isSidebarOpen = false;
  }
}
