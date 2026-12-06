import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Product } from '../models/product.model';
import { CategoryOption, ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class CategoriesComponent implements OnInit {
  categories: CategoryOption[] = [];
  selectedCategory = 'laptops';
  filteredProducts: Product[] = [];
  isLoading = true;
  errorMessage = '';

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {
    this.categories = this.productService.electronicsCategories;
  }

  ngOnInit(): void {
    this.selectCategory(this.selectedCategory);
  }

  selectCategory(categorySlug: string): void {
    this.selectedCategory = categorySlug;
    this.isLoading = true;
    this.errorMessage = '';

    this.productService.getProductsByCategory(categorySlug).subscribe({
      next: (products) => {
        this.filteredProducts = products;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Failed to load products for this category.';
        this.filteredProducts = [];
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
