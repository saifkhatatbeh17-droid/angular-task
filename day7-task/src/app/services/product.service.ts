import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { DummyJsonProductsResponse, Product } from '../models/product.model';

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

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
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
