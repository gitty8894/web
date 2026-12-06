import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { ProductList } from './product-list';
import { CartService, Product } from '../../services/cart';

describe('ProductList', () => {
  let component: ProductList;
  let fixture: ComponentFixture<ProductList>;
  let httpMock: HttpTestingController;
  let cartService: CartService;

  const mockProducts: Product[] = [
    {
      id: 1,
      title: 'Cotton T-Shirt',
      price: 22.99,
      image: 'https://example.com/shirt.png',
      category: "men's clothing",
    },
    {
      id: 2,
      title: 'Gold Bracelet',
      price: 89.5,
      image: 'https://example.com/bracelet.png',
      category: 'jewelery',
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductList],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    cartService = TestBed.inject(CartService);
    fixture = TestBed.createComponent(ProductList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch and render products from fakestoreapi.com/products', async () => {
    const req = httpMock.expectOne('https://fakestoreapi.com/products');
    expect(req.request.method).toBe('GET');
    req.flush(mockProducts);

    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Cotton T-Shirt');
    expect(compiled.textContent).toContain('Gold Bracelet');
    expect(component.filteredProducts().length).toBe(2);
  });

  it('should filter products and add to cart', async () => {
    const req = httpMock.expectOne('https://fakestoreapi.com/products');
    req.flush(mockProducts);
    await fixture.whenStable();

    component.selectedCategory.set('jewelery');
    expect(component.filteredProducts().length).toBe(1);
    expect(component.filteredProducts()[0].title).toBe('Gold Bracelet');

    cartService.addToCart(mockProducts[1]);
    expect(component.getQuantityInCart(2)).toBe(1);
    expect(cartService.totalCount()).toBe(1);
  });
});
