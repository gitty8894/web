import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Cart } from './cart';
import { CartService, Product } from '../../services/cart';

describe('Cart', () => {
  let component: Cart;
  let fixture: ComponentFixture<Cart>;
  let cartService: CartService;

  const sampleProduct: Product = {
    id: 1,
    title: 'Backpack',
    price: 55.5,
    image: 'https://example.com/bag.png',
    category: 'accessories',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cart],
      providers: [provideRouter([])],
    }).compileComponents();

    cartService = TestBed.inject(CartService);
    fixture = TestBed.createComponent(Cart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create and show empty cart state', () => {
    expect(component).toBeTruthy();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Your cart is currently empty.');
  });

  it('should display added items and place order on checkout', async () => {
    cartService.addToCart(sampleProduct);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Backpack');

    component.checkout();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(cartService.totalCount()).toBe(0);
    expect(component.lastOrderTotal()).toBeCloseTo(55.5, 2);
    expect(compiled.textContent).toContain('Order placed!');
  });
});
