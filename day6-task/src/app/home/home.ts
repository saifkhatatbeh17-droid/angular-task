import { Component, OnInit, inject } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductCount, ProductService } from '../services/product.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnInit {
  private readonly productService = inject(ProductService);

  storeName = 'ElectroShop';
  welcomeMessage = 'Welcome to ElectroShop!';
  storeDescription =
    'Your trusted destination for modern electronics, computers, smartphones, and premium tech accessories — delivering top quality at competitive prices.';

  featuredProducts: Product[] = [];
  specialOffers: Product[] = [];
  totalProducts = 0;
  availableProducts = 0;

  ngOnInit(): void {
    this.productService.getProductsObservable().subscribe((products: Product[]) => {
      this.featuredProducts = products.slice(0, 4);
      this.specialOffers = products.filter((product) => product.discount > 0).slice(0, 3);
    });

    this.productService.getProductCount().subscribe((counts: ProductCount) => {
      this.totalProducts = counts.total;
      this.availableProducts = counts.available;
    });
  }

  getDiscountedPrice(product: Product): number {
    return Math.round(product.price - (product.price * product.discount) / 100);
  }
}
