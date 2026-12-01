import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

export interface ProductCount {
  total: number;
  available: number;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      description:
        'High-performance laptop with Intel Core i7 processor, 16GB RAM, and 512GB NVMe SSD.',
      price: 850,
      category: 'Electronics',
      image: 'images/laptop.svg',
      isAvailable: true,
      discount: 15,
    },
    {
      id: 2,
      name: 'Smartphone',
      description:
        'Sleek 5G smartphone featuring an AMOLED display, triple camera system, and all-day battery.',
      price: 450,
      category: 'Electronics',
      image: 'images/smartphone.svg',
      isAvailable: true,
      discount: 0,
    },
    {
      id: 3,
      name: 'Headphones',
      description:
        'Wireless over-ear Bluetooth headphones with active noise cancellation and studio-grade sound.',
      price: 120,
      category: 'Accessories',
      image: 'images/headphones.svg',
      isAvailable: false,
      discount: 10,
    },
    {
      id: 4,
      name: 'Smart Watch',
      description:
        'Water-resistant smart watch with heart-rate tracking, GPS, notifications, and 7-day battery life.',
      price: 180,
      category: 'Accessories',
      image: 'images/smartwatch.svg',
      isAvailable: true,
      discount: 20,
    },
    {
      id: 5,
      name: 'Tablet',
      description:
        'Lightweight 11-inch tablet ideal for streaming, note-taking, reading, and productivity on the go.',
      price: 300,
      category: 'Electronics',
      image: 'images/tablet.svg',
      isAvailable: false,
      discount: 5,
    },
    {
      id: 6,
      name: 'Keyboard',
      description:
        'Tactile mechanical keyboard with customizable RGB backlighting and durable aluminum frame.',
      price: 65,
      category: 'Accessories',
      image: 'images/keyboard.svg',
      isAvailable: true,
      discount: 0,
    },
    {
      id: 7,
      name: 'Gaming Mouse',
      description:
        'Ergonomic precision gaming mouse with adjustable DPI sensor and programmable side buttons.',
      price: 45,
      category: 'Accessories',
      image: 'images/mouse.svg',
      isAvailable: true,
      discount: 10,
    },
    {
      id: 8,
      name: 'Monitor',
      description:
        '27-inch Full HD IPS monitor with ultra-thin bezels, 144Hz refresh rate, and eye-care mode.',
      price: 220,
      category: 'Electronics',
      image: 'images/monitor.svg',
      isAvailable: false,
      discount: 0,
    },
  ];

  getProducts(): Product[] {
    return [...this.products];
  }

  getProductById(id: number): Product | undefined {
    return this.products.find((product) => product.id === id);
  }

  addProduct(product: Product): void {
    this.products = [...this.products, product];
  }

  updateProduct(id: number, updatedProduct: Product): void {
    this.products = this.products.map((product) =>
      product.id === id ? { ...updatedProduct, id } : product
    );
  }

  deleteProduct(id: number): void {
    this.products = this.products.filter((product) => product.id !== id);
  }

  getProductsObservable(): Observable<Product[]> {
    return of([...this.products]);
  }

  getProductCount(): Observable<ProductCount> {
    const total = this.products.length;
    const available = this.products.filter((product) => product.isAvailable).length;
    return of({ total, available });
  }
}
