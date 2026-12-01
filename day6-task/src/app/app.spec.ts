import { TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { vi } from 'vitest';
import { App } from './app';
import { routes } from './app-routing-module';
import { HomeComponent } from './home/home';
import { ProductsComponent } from './products/products';
import { ProductDetailsComponent } from './product-details/product-details';
import { CategoriesComponent } from './categories/categories';
import { AddProductComponent } from './add-product/add-product';
import { NotFoundComponent } from './not-found/not-found';
import { ProductService } from './services/product.service';
import { Product } from './models/product.model';

describe('ElectroShop – Shared Data & Service Management', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, FormsModule, RouterModule.forRoot(routes)],
      declarations: [
        App,
        HomeComponent,
        ProductsComponent,
        ProductDetailsComponent,
        CategoriesComponent,
        AddProductComponent,
        NotFoundComponent,
      ],
    }).compileComponents();
  });

  it('should perform CRUD operations and emit Observables in ProductService', () => {
    const service = TestBed.inject(ProductService);
    expect(service.getProducts().length).toBe(8);
    expect(service.getProductById(1)?.name).toBe('Laptop');
    expect(service.getProductById(999)).toBeUndefined();

    let countSnapshot = { total: 0, available: 0 };
    service.getProductCount().subscribe((c) => (countSnapshot = c));
    expect(countSnapshot).toEqual({ total: 8, available: 5 });

    const added: Product = {
      id: 9,
      name: 'Webcam HD',
      description: '1080p USB streaming webcam',
      price: 75,
      category: 'Accessories',
      image: 'images/monitor.svg',
      isAvailable: true,
      discount: 5,
    };
    service.addProduct(added);
    expect(service.getProducts().length).toBe(9);

    service.updateProduct(9, { ...added, price: 80, name: 'Webcam 4K' });
    expect(service.getProductById(9)?.name).toBe('Webcam 4K');
    expect(service.getProductById(9)?.price).toBe(80);

    service.deleteProduct(9);
    expect(service.getProductById(9)).toBeUndefined();
    expect(service.getProducts().length).toBe(8);

    let observedProducts: Product[] = [];
    service.getProductsObservable().subscribe((list) => (observedProducts = list));
    expect(observedProducts.length).toBe(8);
  });

  it('should render navigation menu including Add Product link', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const navText = (fixture.nativeElement as HTMLElement).querySelector('.navbar')?.textContent ?? '';
    expect(navText).toContain('ElectroShop');
    expect(navText).toContain('Home');
    expect(navText).toContain('Products');
    expect(navText).toContain('Categories');
    expect(navText).toContain('Add Product');
  });

  it('should render overview banner and Featured Products on HomeComponent', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', HomeComponent);
    const text = harness.routeNativeElement?.textContent ?? '';

    expect(text).toContain('ELECTROSHOP OVERVIEW');
    expect(text).toContain('8 Total Products');
    expect(text).toContain('5 Available Products');
    expect(text).toContain('Featured Products');

    const featuredCards = harness.routeNativeElement?.querySelectorAll('.featured-card');
    expect(featuredCards?.length).toBeGreaterThanOrEqual(3);
  });

  it('should display products via Observable and delete a product when Delete is clicked', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/products', ProductsComponent);

    let cards = harness.routeNativeElement?.querySelectorAll('.product-card');
    expect(cards?.length).toBe(8);

    const firstDeleteBtn = harness.routeNativeElement?.querySelector('.delete-btn') as HTMLButtonElement;
    firstDeleteBtn.click();
    harness.detectChanges();

    cards = harness.routeNativeElement?.querySelectorAll('.product-card');
    expect(cards?.length).toBe(7);
    expect(harness.routeNativeElement?.textContent).not.toContain('Laptop');
  });

  it('should display product details from ProductService and handle invalid IDs', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/products/1', ProductDetailsComponent);
    expect(harness.routeNativeElement?.textContent).toContain('Laptop');
    expect(harness.routeNativeElement?.textContent).toContain('15% OFF');

    await harness.navigateByUrl('/products/999', ProductDetailsComponent);
    expect(harness.routeNativeElement?.textContent).toContain('Product Not Found');
  });

  it('should add a new product in AddProductComponent and navigate to /products', async () => {
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);
    const addComponent = await harness.navigateByUrl('/add-product', AddProductComponent);

    addComponent.name = 'Bluetooth Speaker';
    addComponent.description = 'Portable waterproof speaker with deep bass';
    addComponent.price = 95;
    addComponent.category = 'Accessories';
    addComponent.image = 'images/headphones.svg';
    addComponent.isAvailable = true;
    addComponent.discount = 10;

    addComponent.onSubmit();
    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(router.url).toBe('/products');
    expect(harness.routeNativeElement?.textContent).toContain('Bluetooth Speaker');

    // Verify shared state on HomeComponent overview banner
    await harness.navigateByUrl('/', HomeComponent);
    expect(harness.routeNativeElement?.textContent).toContain('9 Total Products');
    expect(harness.routeNativeElement?.textContent).toContain('6 Available Products');
  });

  it('should load CategoriesComponent with loading indicator and handle wildcard 404 route', async () => {
    vi.useFakeTimers();
    try {
      const harness = await RouterTestingHarness.create();
      await harness.navigateByUrl('/categories', CategoriesComponent);
      expect(harness.routeNativeElement?.textContent).toContain('Loading categories');

      vi.advanceTimersByTime(1100);
      harness.detectChanges();
      expect(harness.routeNativeElement?.querySelectorAll('.category-card').length).toBe(5);

      await harness.navigateByUrl('/unknown-route', NotFoundComponent);
      expect(harness.routeNativeElement?.textContent).toContain('Page Not Found');
    } finally {
      vi.useRealTimers();
    }
  });
});
