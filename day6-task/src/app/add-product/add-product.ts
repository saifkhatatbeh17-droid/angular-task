import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-add-product',
  standalone: false,
  templateUrl: './add-product.html',
  styleUrl: './add-product.css',
})
export class AddProductComponent {
  private readonly productService = inject(ProductService);
  private readonly router = inject(Router);

  name = '';
  description = '';
  price: number | null = null;
  category = 'Electronics';
  image = 'images/laptop.svg';
  isAvailable = true;
  discount = 0;

  errorMessage = '';

  categories: string[] = [
    'Electronics',
    'Accessories',
    'Smartphones & Tablets',
    'Smart Wearables',
    'Gaming & Peripherals',
  ];

  onSubmit(): void {
    const trimmedName = this.name.trim();
    const trimmedDescription = this.description.trim();
    const trimmedImage = this.image.trim();

    if (!trimmedName || !trimmedDescription || this.price === null || this.price < 0) {
      this.errorMessage = 'Please fill in all required fields with valid values.';
      return;
    }

    const existingProducts: Product[] = this.productService.getProducts();
    const nextId =
      existingProducts.length > 0
        ? Math.max(...existingProducts.map((product) => product.id)) + 1
        : 1;

    const newProduct: Product = {
      id: nextId,
      name: trimmedName,
      description: trimmedDescription,
      price: Number(this.price),
      category: this.category,
      image: trimmedImage || 'images/laptop.svg',
      isAvailable: this.isAvailable,
      discount: Math.max(0, Math.min(100, Number(this.discount) || 0)),
    };

    this.productService.addProduct(newProduct);
    this.router.navigate(['/products']);
  }
}
