import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Navbar } from './navbar';
import { CartService } from '../../services/cart';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;
  let cartService: CartService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideRouter([])],
    }).compileComponents();

    cartService = TestBed.inject(CartService);
    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create and reflect cart item count', async () => {
    expect(component).toBeTruthy();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Cart (0)');

    cartService.addToCart({
      id: 1,
      title: 'Test Item',
      price: 10,
      image: 'https://example.com/item.png',
      category: 'electronics',
    });
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.textContent).toContain('Cart (1)');
  });
});
