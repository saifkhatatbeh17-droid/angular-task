import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-management',
  standalone: false,
  templateUrl: './product-management.html',
  styleUrl: './product-management.css',
})
export class ProductManagementComponent implements OnInit {
  products: Product[] = [];
  isLoading = true;
  errorMessage = '';
  successMessage = '';
  productPendingDelete: Product | null = null;
  isDeleting = false;

  constructor(
    private productService: ProductService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(forceRefresh = false): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.productService.getManagedProducts(forceRefresh).subscribe({
      next: (products) => {
        this.products = products;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Failed to load products from the server.';
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });
  }

  editProduct(productId: number): void {
    this.router.navigate(['/product-management/edit', productId]);
  }

  requestDelete(product: Product): void {
    this.productPendingDelete = product;
    this.successMessage = '';
    this.errorMessage = '';
    this.cdr.markForCheck();
  }

  cancelDelete(): void {
    this.productPendingDelete = null;
    this.cdr.markForCheck();
  }

  confirmDelete(): void {
    if (!this.productPendingDelete || this.isDeleting) {
      return;
    }

    const target = this.productPendingDelete;
    this.isDeleting = true;
    this.errorMessage = '';

    this.productService.deleteProduct(target.id).subscribe({
      next: (deleted) => {
        this.products = this.products.filter((p) => p.id !== target.id);
        this.productPendingDelete = null;
        this.isDeleting = false;
        this.successMessage = `Product "${deleted.title ?? target.title}" (ID: ${deleted.id ?? target.id}) was deleted successfully.`;
        this.cdr.markForCheck();
      },
      error: () => {
        this.isDeleting = false;
        this.errorMessage = `Failed to delete product "${target.title}" (ID: ${target.id}). Please try again.`;
        this.cdr.markForCheck();
      },
    });
  }
}
