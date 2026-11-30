import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PRODUCTS, Product } from '../products.data';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);

  products: Product[] = PRODUCTS;
  product = signal<Product | undefined>(undefined);
  requestedId = signal<string | null>(null);

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const rawId = params.get('id');
      this.requestedId.set(rawId);
      const id = Number(rawId);
      this.product.set(Number.isNaN(id) ? undefined : this.products.find((item) => item.id === id));
    });
  }

  getFinalPrice(product: Product): number {
    return Math.round(product.price - (product.price * product.discount) / 100);
  }
}
