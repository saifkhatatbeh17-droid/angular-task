import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.html',
  styleUrl: './special-offers.css',
})
export class SpecialOffersComponent implements OnInit {
  offerProducts: Product[] = [];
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
        this.offerProducts = products.filter((product) => product.discountPercentage > 0);
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Failed to load special offers.';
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
