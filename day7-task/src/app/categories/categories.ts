import { Component, OnInit } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class CategoriesComponent implements OnInit {
  categories: string[] = [
    'laptops',
    'smartphones',
    'accessories',
    'gaming',
    'home appliances',
    'cameras',
  ];

  allProducts: Product[] = [];
  selectedCategory = 'laptops';
  filteredProducts: Product[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.allProducts = this.productService.getProducts();
    this.selectCategory(this.selectedCategory);
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.filteredProducts = this.allProducts.filter((p) => p.category === category);
  }

  getCategoryCount(category: string): number {
    return this.allProducts.filter((p) => p.category === category).length;
  }
}
