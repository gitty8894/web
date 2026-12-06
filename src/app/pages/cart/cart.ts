import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  cartService = inject(CartService);
  lastOrderTotal = signal<number | null>(null);

  checkout() {
    if (this.cartService.totalCount() === 0) {
      return;
    }
    const total = this.cartService.totalPrice();
    this.lastOrderTotal.set(total);
    this.cartService.clearCart();
  }
}
