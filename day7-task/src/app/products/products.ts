import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  isLoading = true;
  errorMessage = '';
  addedProductId: number | null = null;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Failed to load electronics products from the server.';
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });
  }

  getFinalPrice(product: Product): number {
    return this.productService.getFinalPrice(product);
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product, 1);
    this.addedProductId = product.id;
  }
}
