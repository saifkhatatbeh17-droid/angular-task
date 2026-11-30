import { TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { vi } from 'vitest';
import { App } from './app';
import { routes } from './app-routing-module';
import { HomeComponent } from './home/home';
import { ProductsComponent } from './products/products';
import { ProductDetailsComponent } from './product-details/product-details';
import { CategoriesComponent } from './categories/categories';
import { NotFoundComponent } from './not-found/not-found';

describe('ElectroShop Multi-Page Application (NgModule)', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, RouterModule.forRoot(routes)],
      declarations: [
        App,
        HomeComponent,
        ProductsComponent,
        ProductDetailsComponent,
        CategoriesComponent,
        NotFoundComponent,
      ],
    }).compileComponents();
  });

  it('should create the App component and render navigation links', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const navText = compiled.querySelector('.navbar')?.textContent ?? '';
    expect(navText).toContain('ElectroShop');
    expect(navText).toContain('Home');
    expect(navText).toContain('Products');
    expect(navText).toContain('Categories');
  });

  it('should navigate to HomeComponent for / and /home', async () => {
    const harness = await RouterTestingHarness.create();
    const homeRoot = await harness.navigateByUrl('/', HomeComponent);
    expect(homeRoot).toBeTruthy();
    expect(harness.routeNativeElement?.textContent).toContain('Welcome to ElectroShop!');
    expect(harness.routeNativeElement?.textContent).toContain('Special Offers');

    const homeAlias = await harness.navigateByUrl('/home', HomeComponent);
    expect(homeAlias).toBeTruthy();
  });

  it('should display all products on /products with View Details links', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/products', ProductsComponent);
    const cards = harness.routeNativeElement?.querySelectorAll('.product-card');
    expect(cards?.length).toBe(8);
    expect(harness.routeNativeElement?.textContent).toContain('Laptop');
    expect(harness.routeNativeElement?.textContent).toContain('View Details');
  });

  it('should display product details for valid /products/:id and message for invalid ID', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/products/1', ProductDetailsComponent);
    expect(harness.routeNativeElement?.textContent).toContain('Laptop');
    expect(harness.routeNativeElement?.textContent).toContain('15% OFF');
    expect(harness.routeNativeElement?.textContent).toContain('Back to Products');

    await harness.navigateByUrl('/products/999', ProductDetailsComponent);
    expect(harness.routeNativeElement?.textContent).toContain('Product Not Found');
    expect(harness.routeNativeElement?.textContent).toContain('Back to Products');
  });

  it('should show loading message first and then category cards on /categories', async () => {
    vi.useFakeTimers();
    try {
      const harness = await RouterTestingHarness.create();
      await harness.navigateByUrl('/categories', CategoriesComponent);
      expect(harness.routeNativeElement?.textContent).toContain('Loading categories');

      vi.advanceTimersByTime(1100);
      harness.detectChanges();

      const cards = harness.routeNativeElement?.querySelectorAll('.category-card');
      expect(cards?.length).toBe(5);
      expect(harness.routeNativeElement?.textContent).toContain('Electronics');
    } finally {
      vi.useRealTimers();
    }
  });

  it('should display NotFoundComponent for invalid URLs via wildcard route **', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/some-invalid-page', NotFoundComponent);
    expect(harness.routeNativeElement?.textContent).toContain('Page Not Found');
    expect(harness.routeNativeElement?.textContent).toContain('Back to Home');
  });
});
