import { TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { RouterModule } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app-routing-module';
import { HomeComponent } from './home/home';
import { ProductsComponent } from './products/products';
import { CategoriesComponent } from './categories/categories';
import { ProductDetailsComponent } from './product-details/product-details';
import { SpecialOffersComponent } from './special-offers/special-offers';
import { CartComponent } from './cart/cart';
import { CheckoutComponent } from './checkout/checkout';
import { OrderConfirmationComponent } from './order-confirmation/order-confirmation';
import { NotFoundComponent } from './not-found/not-found';
import { ProductManagementComponent } from './product-management/product-management';
import { EditProductComponent } from './edit-product/edit-product';
import { ProductService } from './services/product.service';
import { CartService } from './services/cart.service';
import { Product } from './models/product.model';

const mockProducts: Product[] = [
  {
    id: 78,
    title: 'Apple MacBook Pro 14 Inch Space Grey',
    description: 'High-performance laptop with M1 Pro chip.',
    category: 'laptops',
    price: 1999.99,
    discountPercentage: 10,
    rating: 4.8,
    stock: 15,
    brand: 'Apple',
    sku: 'LAP-APL-078',
    weight: 1600,
    dimensions: { width: 31.26, height: 1.55, depth: 22.12 },
    warrantyInformation: '1 year warranty',
    shippingInformation: 'Ships in 2 business days',
    availabilityStatus: 'In Stock',
    returnPolicy: '30 days return policy',
    minimumOrderQuantity: 1,
    thumbnail: 'https://cdn.dummyjson.com/products/images/laptops/1/thumbnail.png',
    images: ['https://cdn.dummyjson.com/products/images/laptops/1/1.png'],
  },
  {
    id: 121,
    title: 'iPhone 13 Pro',
    description: '5G smartphone with ProMotion OLED display.',
    category: 'smartphones',
    price: 1000,
    discountPercentage: 20,
    rating: 4.6,
    stock: 25,
    brand: 'Apple',
    sku: 'PHN-APL-121',
    thumbnail: 'https://cdn.dummyjson.com/products/images/smartphones/1/thumbnail.png',
    images: ['https://cdn.dummyjson.com/products/images/smartphones/1/1.png'],
  },
  {
    id: 160,
    title: 'Samsung Galaxy Tab S8 Plus',
    description: '12.4-inch AMOLED tablet.',
    category: 'tablets',
    price: 599.99,
    discountPercentage: 0,
    rating: 4.5,
    stock: 8,
    brand: 'Samsung',
    thumbnail: 'https://cdn.dummyjson.com/products/images/tablets/1/thumbnail.png',
    images: ['https://cdn.dummyjson.com/products/images/tablets/1/1.png'],
  },
  {
    id: 999,
    title: 'Non Electronics Item',
    description: 'Should be filtered out of electronics catalog.',
    category: 'groceries',
    price: 10,
    discountPercentage: 0,
    rating: 4.0,
    stock: 50,
    brand: 'Fresh',
    thumbnail: 'https://example.com/grocery.png',
    images: ['https://example.com/grocery.png'],
  },
];

describe('ElectroShop Electronics Store', () => {
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule.forRoot(routes)],
      declarations: [
        App,
        HomeComponent,
        ProductsComponent,
        CategoriesComponent,
        ProductDetailsComponent,
        SpecialOffersComponent,
        CartComponent,
        CheckoutComponent,
        OrderConfirmationComponent,
        NotFoundComponent,
        ProductManagementComponent,
        EditProductComponent,
      ],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch and filter electronics products via ProductService', () => {
    const service = TestBed.inject(ProductService);
    let result: Product[] = [];

    service.getProducts().subscribe((products) => {
      result = products;
    });

    const req = httpMock.expectOne('https://dummyjson.com/products?limit=0');
    expect(req.request.method).toBe('GET');
    req.flush({ products: mockProducts, total: 4, skip: 0, limit: 0 });

    expect(result.length).toBe(3);
    expect(result.some((p) => p.category === 'groceries')).toBe(false);
    expect(service.getFinalPrice(result[1])).toBe(800);
  });

  it('should render navbar links including Cart badge', async () => {
    const fixture = TestBed.createComponent(App);
    const cartService = TestBed.inject(CartService);
    fixture.detectChanges();
    await fixture.whenStable();

    const navbar = (fixture.nativeElement as HTMLElement).querySelector('.navbar')?.textContent ?? '';
    expect(navbar).toContain('Home');
    expect(navbar).toContain('Products');
    expect(navbar).toContain('Categories');
    expect(navbar).toContain('Special Offers');
    expect(navbar).toContain('Product Management');
    expect(navbar).toContain('Cart (0)');

    cartService.addToCart(mockProducts[1], 2);
    fixture.detectChanges();
    const updatedNavbar =
      (fixture.nativeElement as HTMLElement).querySelector('.navbar')?.textContent ?? '';
    expect(updatedNavbar).toContain('Cart (2)');
  });

  it('should display electronics products from API on Products page', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/products', ProductsComponent);

    const req = httpMock.expectOne('https://dummyjson.com/products?limit=0');
    req.flush({ products: mockProducts, total: 4, skip: 0, limit: 0 });
    harness.detectChanges();

    const el = harness.routeNativeElement!;
    expect(el.querySelectorAll('.product-card').length).toBe(3);
    expect(el.textContent).toContain('Apple MacBook Pro 14 Inch Space Grey');
    expect(el.textContent).toContain('Apple');
    expect(el.textContent).toContain('800.00');
  });

  it('should fetch products by category on Categories page', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/categories', CategoriesComponent);

    const laptopsReq = httpMock.expectOne('https://dummyjson.com/products/category/laptops');
    expect(laptopsReq.request.method).toBe('GET');
    laptopsReq.flush({ products: [mockProducts[0]], total: 1, skip: 0, limit: 1 });
    harness.detectChanges();

    expect(harness.routeNativeElement?.textContent).toContain('Apple MacBook Pro 14 Inch Space Grey');

    const buttons = harness.routeNativeElement?.querySelectorAll(
      '.cat-btn'
    ) as NodeListOf<HTMLButtonElement>;
    buttons[1].click();

    const phonesReq = httpMock.expectOne('https://dummyjson.com/products/category/smartphones');
    expect(phonesReq.request.method).toBe('GET');
    phonesReq.flush({ products: [mockProducts[1]], total: 1, skip: 0, limit: 1 });
    harness.detectChanges();

    expect(harness.routeNativeElement?.textContent).toContain('iPhone 13 Pro');
  });

  it('should display product details and specs from API by ID', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/products/78', ProductDetailsComponent);

    const req = httpMock.expectOne('https://dummyjson.com/products/78');
    expect(req.request.method).toBe('GET');
    req.flush(mockProducts[0]);
    harness.detectChanges();

    const text = harness.routeNativeElement?.textContent ?? '';
    expect(text).toContain('Apple MacBook Pro 14 Inch Space Grey');
    expect(text).toContain('LAP-APL-078');
    expect(text).toContain('Available Stock: 15');
  });

  it('should show discounted products on Special Offers page', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/special-offers', SpecialOffersComponent);

    const req = httpMock.expectOne('https://dummyjson.com/products?limit=0');
    req.flush({ products: mockProducts, total: 4, skip: 0, limit: 0 });
    harness.detectChanges();

    expect(harness.routeNativeElement?.querySelectorAll('.offer-card').length).toBe(2);
  });

  it('should submit purchase order via POST /carts/add and display Order Confirmation', async () => {
    const cartService = TestBed.inject(CartService);
    cartService.addToCart(mockProducts[1], 2);

    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/checkout', CheckoutComponent);

    component.checkoutForm.setValue({
      customerName: 'Jane Smith',
      email: 'jane@example.com',
      phoneNumber: '5551234567',
      deliveryAddress: '456 Tech Ave, Austin, TX',
    });

    component.submitOrder();

    const postReq = httpMock.expectOne('https://dummyjson.com/carts/add');
    expect(postReq.request.method).toBe('POST');
    expect(postReq.request.body).toEqual({
      userId: 1,
      products: [{ id: 121, quantity: 2 }],
    });

    postReq.flush({
      id: 51,
      products: [
        {
          id: 121,
          title: 'iPhone 13 Pro',
          price: 1000,
          quantity: 2,
          total: 2000,
          discountPercentage: 20,
          discountedTotal: 1600,
          thumbnail: mockProducts[1].thumbnail,
        },
      ],
      total: 2000,
      discountedTotal: 1600,
      userId: 1,
      totalProducts: 1,
      totalQuantity: 2,
    });

    await harness.navigateByUrl('/order-confirmation', OrderConfirmationComponent);
    const text = harness.routeNativeElement?.textContent ?? '';
    expect(text).toContain('Order Confirmed!');
    expect(text).toContain('#51');
    expect(text).toContain('Jane Smith');
    expect(text).toContain('456 Tech Ave, Austin, TX');
    expect(text).toContain('1,600.00');
  });

  it('should show 404 page for unknown routes', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/bad-url', NotFoundComponent);
    expect(harness.routeNativeElement?.textContent).toContain('Page Not Found');
  });

  it('should display products in Product Management table with Edit and Delete actions', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/product-management', ProductManagementComponent);

    const req = httpMock.expectOne('https://dummyjson.com/products?limit=0');
    expect(req.request.method).toBe('GET');
    req.flush({ products: mockProducts, total: 4, skip: 0, limit: 0 });
    harness.detectChanges();

    const el = harness.routeNativeElement!;
    const rows = el.querySelectorAll('tbody tr');
    expect(rows.length).toBe(3);
    expect(el.textContent).toContain('#78');
    expect(el.textContent).toContain('Apple MacBook Pro 14 Inch Space Grey');
    expect(el.textContent).toContain('Edit Product');
    expect(el.textContent).toContain('Delete Product');
  });

  it('should load product by ID, populate edit form, and update via PUT /products/:id', async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl(
      '/product-management/edit/78',
      EditProductComponent
    );

    const getReq = httpMock.expectOne('https://dummyjson.com/products/78');
    expect(getReq.request.method).toBe('GET');
    getReq.flush(mockProducts[0]);
    harness.detectChanges();

    expect(component.editForm.value.title).toBe('Apple MacBook Pro 14 Inch Space Grey');
    expect(component.editForm.value.price).toBe(1999.99);
    expect(component.editForm.value.stock).toBe(15);

    component.editForm.patchValue({
      title: 'MacBook Pro 14 M3',
      price: 1799.99,
      stock: 20,
    });

    component.onSubmit();

    const putReq = httpMock.expectOne('https://dummyjson.com/products/78');
    expect(putReq.request.method).toBe('PUT');
    expect(putReq.request.body.title).toBe('MacBook Pro 14 M3');
    expect(putReq.request.body.price).toBe(1799.99);

    putReq.flush({
      ...mockProducts[0],
      title: 'MacBook Pro 14 M3',
      price: 1799.99,
      stock: 20,
    });
    harness.detectChanges();

    const text = harness.routeNativeElement?.textContent ?? '';
    expect(text).toContain('updated successfully');
    expect(text).toContain('MacBook Pro 14 M3');
    expect(text).toContain('1,799.99');
  });

  it('should confirm and delete a product via DELETE /products/:id and remove it from list', async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl(
      '/product-management',
      ProductManagementComponent
    );

    const getReq = httpMock.expectOne('https://dummyjson.com/products?limit=0');
    getReq.flush({ products: mockProducts, total: 4, skip: 0, limit: 0 });
    harness.detectChanges();

    component.requestDelete(mockProducts[0]);
    harness.detectChanges();

    const el = harness.routeNativeElement!;
    expect(el.textContent).toContain('Confirm Product Deletion');
    expect(el.textContent).toContain('Apple MacBook Pro 14 Inch Space Grey');

    component.confirmDelete();

    const deleteReq = httpMock.expectOne('https://dummyjson.com/products/78');
    expect(deleteReq.request.method).toBe('DELETE');
    deleteReq.flush({
      ...mockProducts[0],
      isDeleted: true,
      deletedOn: '2026-12-07T19:00:00.000Z',
    });
    harness.detectChanges();

    expect(el.textContent).toContain('was deleted successfully');
    expect(el.querySelectorAll('tbody tr').length).toBe(2);
    expect(el.querySelector('tbody')?.textContent).not.toContain(
      'Apple MacBook Pro 14 Inch Space Grey'
    );
  });
});
