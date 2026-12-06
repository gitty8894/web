import { Injectable, signal, computed } from '@angular/core';

export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  description?: string;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  // Stores the list of products added to the cart
  items = signal<Product[]>([]);

  // Automatically recalculates total items and total price
  totalCount = computed(() => this.items().length);
  totalPrice = computed(() =>
    this.items().reduce((sum, item) => sum + item.price, 0)
  );

  addToCart(product: Product) {
    this.items.update((current) => [...current, product]);
  }

  removeFromCart(index: number) {
    this.items.update((current) => current.filter((_, i) => i !== index));
  }

  clearCart() {
    this.items.set([]);
  }
}
