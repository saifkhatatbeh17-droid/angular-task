import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetailsComponent implements OnInit {
  product: Product | undefined;
  finalPrice = 0;
  savings = 0;
  quantity = 1;
  isLoading = true;
  errorMessage = '';
  addedToCart = false;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id || Number.isNaN(id)) {
      this.isLoading = false;
      this.errorMessage = 'Invalid product ID.';
      return;
    }

    this.productService.getProductById(id).subscribe({
      next: (product) => {
        this.product = product;
        this.finalPrice = this.productService.getFinalPrice(product);
        this.savings = Number((product.price - this.finalPrice).toFixed(2));
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Product not found.';
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });
  }

  addToCart(): void {
    if (!this.product) {
      return;
    }
    this.cartService.addToCart(this.product, this.quantity);
    this.addedToCart = true;
  }
}
