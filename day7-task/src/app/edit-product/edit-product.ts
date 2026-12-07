import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Product, ProductUpdatePayload } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-edit-product',
  standalone: false,
  templateUrl: './edit-product.html',
  styleUrl: './edit-product.css',
})
export class EditProductComponent implements OnInit {
  editForm: FormGroup;
  productId!: number;
  product: Product | null = null;
  updatedProduct: Product | null = null;
  isLoading = true;
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {
    this.editForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(2)]],
      description: ['', [Validators.required, Validators.minLength(5)]],
      price: [0, [Validators.required, Validators.min(0)]],
      brand: ['', [Validators.required]],
      category: ['', [Validators.required]],
      stock: [0, [Validators.required, Validators.min(0)]],
      discountPercentage: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
      thumbnail: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    const idParam = Number(this.route.snapshot.paramMap.get('id'));
    if (!idParam || Number.isNaN(idParam)) {
      this.errorMessage = 'Invalid product ID.';
      this.isLoading = false;
      return;
    }

    this.productId = idParam;
    this.loadProductDetails();
  }

  loadProductDetails(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.productService.getProductById(this.productId).subscribe({
      next: (product) => {
        this.product = product;
        this.populateForm(product);
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Failed to retrieve product details from the server.';
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });
  }

  private populateForm(product: Product): void {
    this.editForm.patchValue({
      title: product.title,
      description: product.description,
      price: product.price,
      brand: product.brand ?? '',
      category: product.category,
      stock: product.stock,
      discountPercentage: product.discountPercentage ?? 0,
      thumbnail: product.thumbnail,
    });
  }

  onSubmit(): void {
    if (this.editForm.invalid || this.isSubmitting) {
      this.editForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    const raw = this.editForm.value;
    const payload: ProductUpdatePayload = {
      title: String(raw.title).trim(),
      description: String(raw.description).trim(),
      price: Number(raw.price),
      brand: String(raw.brand).trim(),
      category: String(raw.category).trim(),
      stock: Number(raw.stock),
      discountPercentage: Number(raw.discountPercentage),
      thumbnail: String(raw.thumbnail).trim(),
    };

    this.productService.updateProduct(this.productId, payload).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        this.updatedProduct = response;
        this.product = response;
        this.populateForm(response);
        this.successMessage = `Product "${response.title}" (ID: #${response.id}) updated successfully!`;
        this.cdr.markForCheck();
      },
      error: () => {
        this.isSubmitting = false;
        this.errorMessage = 'Failed to update the product. Please try again.';
        this.cdr.markForCheck();
      },
    });
  }
}
