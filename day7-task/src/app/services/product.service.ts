import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of, tap } from 'rxjs';
import {
  DeletedProductResponse,
  DummyJsonProductsResponse,
  Product,
  ProductUpdatePayload,
} from '../models/product.model';

export interface CategoryOption {
  slug: string;
  label: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly apiUrl = 'https://dummyjson.com/products';

  readonly electronicsCategories: CategoryOption[] = [
    { slug: 'laptops', label: 'Laptops' },
    { slug: 'smartphones', label: 'Smartphones' },
    { slug: 'tablets', label: 'Tablets' },
    { slug: 'mobile-accessories', label: 'Headphones, Smart Watches & Accessories' },
  ];

  private readonly electronicsCategorySlugs = this.electronicsCategories.map((c) => c.slug);
  private managedProducts: Product[] | null = null;
  private updatedProducts = new Map<number, Product>();
  private deletedProductIds = new Set<number>();

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http
      .get<DummyJsonProductsResponse>(`${this.apiUrl}?limit=0`)
      .pipe(
        map((response) =>
          response.products.filter((product) =>
            this.electronicsCategorySlugs.includes(product.category)
          )
        )
      );
  }

  getManagedProducts(forceRefresh = false): Observable<Product[]> {
    if (this.managedProducts && !forceRefresh) {
      return of([...this.managedProducts]);
    }

    return this.getProducts().pipe(
      map((products) =>
        products
          .filter((product) => !this.deletedProductIds.has(product.id))
          .map((product) => this.updatedProducts.get(product.id) ?? product)
      ),
      tap((products) => {
        this.managedProducts = products;
      })
    );
  }

  getProductById(id: number): Observable<Product> {
    return this.http
      .get<Product>(`${this.apiUrl}/${id}`)
      .pipe(map((product) => this.updatedProducts.get(id) ?? product));
  }

  updateProduct(id: number, payload: ProductUpdatePayload): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, payload).pipe(
      map((response) => ({
        ...response,
        ...payload,
        id: response.id ?? id,
      })),
      tap((updated) => {
        this.updatedProducts.set(id, updated);
        if (this.managedProducts) {
          this.managedProducts = this.managedProducts.map((p) => (p.id === id ? updated : p));
        }
      })
    );
  }

  deleteProduct(id: number): Observable<DeletedProductResponse> {
    return this.http.delete<DeletedProductResponse>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.deletedProductIds.add(id);
        this.updatedProducts.delete(id);
        if (this.managedProducts) {
          this.managedProducts = this.managedProducts.filter((p) => p.id !== id);
        }
      })
    );
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http
      .get<DummyJsonProductsResponse>(`${this.apiUrl}/category/${encodeURIComponent(category)}`)
      .pipe(map((response) => response.products));
  }

  getFinalPrice(product: Product): number {
    const discount = product.discountPercentage ?? 0;
    return Number((product.price * (1 - discount / 100)).toFixed(2));
  }
}
