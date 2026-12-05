import { TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app-routing-module';
import { HomeComponent } from './home/home';
import { ProductsComponent } from './products/products';
import { CategoriesComponent } from './categories/categories';
import { ProductDetailsComponent } from './product-details/product-details';
import { SpecialOffersComponent } from './special-offers/special-offers';
import { NotFoundComponent } from './not-found/not-found';
import { ProductService } from './services/product.service';

describe('ElectroShop Day 7', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, RouterModule.forRoot(routes)],
      declarations: [
        App,
        HomeComponent,
        ProductsComponent,
        CategoriesComponent,
        ProductDetailsComponent,
        SpecialOffersComponent,
        NotFoundComponent,
      ],
    }).compileComponents();
  });

  it('should provide at least 12 products from ProductService', () => {
    const service = TestBed.inject(ProductService);
    expect(service.getProducts().length).toBeGreaterThanOrEqual(12);
    const laptop = service.getProductById(1)!;
    expect(service.getFinalPrice(laptop)).toBe(800);
  });

  it('should render navbar links for Home, Products, Categories, and Special Offers', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const text = (fixture.nativeElement as HTMLElement).querySelector('.navbar')?.textContent ?? '';
    expect(text).toContain('Home');
    expect(text).toContain('Products');
    expect(text).toContain('Categories');
    expect(text).toContain('Special Offers');
  });

  it('should display 4 featured products and stats on Home page', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', HomeComponent);
    const el = harness.routeNativeElement!;
    expect(el.textContent).toContain('Welcome To Electroshop');
    expect(el.querySelectorAll('.card').length).toBe(4);
    expect(el.textContent).toContain('12');
    expect(el.textContent).toContain('20%');
  });

  it('should display all 12 products with pipes on Products page', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/products', ProductsComponent);
    const el = harness.routeNativeElement!;
    expect(el.querySelectorAll('.product-card').length).toBe(12);
    expect(el.textContent).toContain('LAPTOP - GAMING SERIES');
    expect(el.textContent).toContain('800.00 JOD');
    expect(el.textContent).toContain('20%');
  });

  it('should filter products by category and show empty message on Categories page', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/categories', CategoriesComponent);
    expect(harness.routeNativeElement?.textContent).toContain('Explore our latest laptops');

    const buttons = harness.routeNativeElement?.querySelectorAll('.cat-btn') as NodeListOf<HTMLButtonElement>;
    buttons[buttons.length - 1].click();
    harness.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('No products are available');
  });

  it('should calculate and display final price on Product Details page', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/products/1', ProductDetailsComponent);
    const text = harness.routeNativeElement?.textContent ?? '';
    expect(text).toContain('Laptop - Gaming Series');
    expect(text).toContain('1,000.00');
    expect(text).toContain('20%');
    expect(text).toContain('800.00');
    expect(text).toContain('200.00 JOD');
  });

  it('should show first 6 discounted products on Special Offers page and handle 404', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/special-offers', SpecialOffersComponent);
    expect(harness.routeNativeElement?.querySelectorAll('.offer-card').length).toBe(6);

    await harness.navigateByUrl('/bad-url', NotFoundComponent);
    expect(harness.routeNativeElement?.textContent).toContain('Page Not Found');
  });
});
