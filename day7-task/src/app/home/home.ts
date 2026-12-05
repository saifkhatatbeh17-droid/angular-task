import { Component, OnInit } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnInit {
  welcomeTitle = 'welcome to electroshop';
  description = 'Your smart online electronics store for laptops, smartphones, gaming, accessories, and home appliances.';

  products: Product[] = [];
  totalProducts = 0;
  availableProducts = 0;
  discountedProducts = 0;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.products = this.productService.getProducts();
    this.totalProducts = this.products.length;
    this.availableProducts = this.products.filter((p) => p.isAvailable).length;
    this.discountedProducts = this.products.filter((p) => p.discount > 0).length;
  }
}
