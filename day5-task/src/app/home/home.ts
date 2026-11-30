import { Component } from '@angular/core';
import { PRODUCTS, Product } from '../products.data';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {
  storeName = 'ElectroShop';
  welcomeMessage = 'Welcome to ElectroShop!';
  storeDescription =
    'Your trusted destination for modern electronics, computers, smartphones, and premium tech accessories — delivering top quality at competitive prices.';

  specialOffers: Product[] = PRODUCTS.filter((product) => product.discount > 0).slice(0, 3);

  getDiscountedPrice(product: Product): number {
    return Math.round(product.price - (product.price * product.discount) / 100);
  }
}
