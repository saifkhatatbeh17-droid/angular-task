import { Component } from '@angular/core';
import { PRODUCTS, Product } from '../products.data';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class ProductsComponent {
  products: Product[] = PRODUCTS;
}
