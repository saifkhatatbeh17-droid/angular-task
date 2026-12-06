import { Component, OnInit } from '@angular/core';
import { OrderConfirmation } from '../models/cart.model';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-order-confirmation',
  standalone: false,
  templateUrl: './order-confirmation.html',
  styleUrl: './order-confirmation.css',
})
export class OrderConfirmationComponent implements OnInit {
  confirmation: OrderConfirmation | null = null;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.confirmation = this.cartService.getLastOrderConfirmation();
  }

  getItemSubtotal(price: number, discountPercentage: number, quantity: number): number {
    const unitPrice = price * (1 - (discountPercentage ?? 0) / 100);
    return Number((unitPrice * quantity).toFixed(2));
  }
}
