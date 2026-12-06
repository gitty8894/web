import { TestBed } from '@angular/core/testing';
import { CartService, Product } from './cart';

describe('CartService', () => {
  let service: CartService;

  const sampleProduct: Product = {
    id: 1,
    title: 'Sample Jacket',
    price: 49.99,
    image: 'https://example.com/jacket.png',
    category: 'clothing',
  };

  const secondProduct: Product = {
    id: 2,
    title: 'Sample Watch',
    price: 120.0,
    image: 'https://example.com/watch.png',
    category: 'accessories',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });

  it('should start with an empty cart', () => {
    expect(service.items()).toEqual([]);
    expect(service.totalCount()).toBe(0);
    expect(service.totalPrice()).toBe(0);
  });

  it('should add products and compute totals', () => {
    service.addToCart(sampleProduct);
    service.addToCart(secondProduct);

    expect(service.totalCount()).toBe(2);
    expect(service.totalPrice()).toBeCloseTo(169.99, 2);
  });

  it('should remove a product by index', () => {
    service.addToCart(sampleProduct);
    service.addToCart(secondProduct);

    service.removeFromCart(0);

    expect(service.items()).toEqual([secondProduct]);
    expect(service.totalCount()).toBe(1);
    expect(service.totalPrice()).toBeCloseTo(120.0, 2);
  });

  it('should clear all items from the cart', () => {
    service.addToCart(sampleProduct);
    service.clearCart();

    expect(service.items()).toEqual([]);
    expect(service.totalCount()).toBe(0);
    expect(service.totalPrice()).toBe(0);
  });
});
