import { Component, OnInit } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.html',
  styleUrl: './special-offers.css',
})
export class SpecialOffersComponent implements OnInit {
  offerProducts: Product[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.offerProducts = this.productService
      .getProducts()
      .filter((product) => product.discount > 0);
  }

  getFinalPrice(product: Product): number {
    return this.productService.getFinalPrice(product);
  }
}
