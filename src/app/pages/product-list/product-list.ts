import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { CartService, Product } from '../../services/cart';

@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  cartService = inject(CartService);

  searchQuery = signal('');
  selectedCategory = signal('all');

  // Automatically fetches products and tracks loading/error states
  products = httpResource<Product[]>(() => 'https://fakestoreapi.com/products');

  categories = computed(() => {
    const items = this.products.value() ?? [];
    return Array.from(new Set(items.map((product) => product.category)));
  });

  filteredProducts = computed(() => {
    const items = this.products.value() ?? [];
    const query = this.searchQuery().trim().toLowerCase();
    const category = this.selectedCategory();

    return items.filter((product) => {
      const matchesCategory =
        category === 'all' || product.category === category;
      const matchesQuery =
        !query || product.title.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  });

  onSearchInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.searchQuery.set(target.value);
  }

  onCategoryChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    this.selectedCategory.set(target.value);
  }

  getQuantityInCart(productId: number): number {
    return this.cartService.items().filter((item) => item.id === productId).length;
  }
}
