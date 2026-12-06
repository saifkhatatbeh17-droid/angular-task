import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CartItem } from '../models/cart.model';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class CartComponent implements OnInit {
  items: CartItem[] = [];

  constructor(
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.items = this.cartService.getItems();
    this.cartService.items$.subscribe((items) => {
      this.items = items;
      this.cdr.markForCheck();
    });
  }

  getUnitPrice(item: CartItem): number {
    return this.cartService.getUnitPrice(item.product);
  }

  getSubtotal(item: CartItem): number {
    return this.cartService.getItemSubtotal(item);
  }

  getGrandTotal(): number {
    return this.cartService.getGrandTotal();
  }

  increaseQty(item: CartItem): void {
    this.cartService.updateQuantity(item.product.id, item.quantity + 1);
  }

  decreaseQty(item: CartItem): void {
    this.cartService.updateQuantity(item.product.id, item.quantity - 1);
  }

  removeItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  clearCart(): void {
    this.cartService.clearCart();
  }
}
