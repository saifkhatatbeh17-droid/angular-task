import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnInit {
  welcomeTitle = 'welcome to electroshop';
  description =
    'Your smart online electronics store for laptops, smartphones, tablets, headphones, smart watches, and accessories.';

  products: Product[] = [];
  totalProducts = 0;
  availableProducts = 0;
  discountedProducts = 0;
  isLoading = true;
  errorMessage = '';

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.totalProducts = products.length;
        this.availableProducts = products.filter((p) => p.stock > 0).length;
        this.discountedProducts = products.filter((p) => p.discountPercentage > 0).length;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Failed to load products from the API. Please try again.';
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
  }
}
