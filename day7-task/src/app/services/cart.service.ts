import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';
import {
  CartItem,
  DummyJsonCartResponse,
  OrderConfirmation,
  OrderCustomerInfo,
} from '../models/cart.model';
import { Product } from '../models/product.model';
import { ProductService } from './product.service';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly cartsApiUrl = 'https://dummyjson.com/carts/add';
  private readonly itemsSubject = new BehaviorSubject<CartItem[]>([]);
  readonly items$ = this.itemsSubject.asObservable();

  private lastOrderConfirmation: OrderConfirmation | null = null;

  constructor(
    private http: HttpClient,
    private productService: ProductService
  ) {}

  getItems(): CartItem[] {
    return this.itemsSubject.value;
  }

  addToCart(product: Product, quantity = 1): void {
    const qty = Math.max(1, Math.floor(quantity));
    const current = [...this.itemsSubject.value];
    const existingIndex = current.findIndex((item) => item.product.id === product.id);

    if (existingIndex > -1) {
      const updated = {
        ...current[existingIndex],
        quantity: current[existingIndex].quantity + qty,
      };
      current[existingIndex] = updated;
    } else {
      current.push({ product, quantity: qty });
    }

    this.itemsSubject.next(current);
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    const updated = this.itemsSubject.value.map((item) =>
      item.product.id === productId ? { ...item, quantity: Math.floor(quantity) } : item
    );
    this.itemsSubject.next(updated);
  }

  removeFromCart(productId: number): void {
    const updated = this.itemsSubject.value.filter((item) => item.product.id !== productId);
    this.itemsSubject.next(updated);
  }

  clearCart(): void {
    this.itemsSubject.next([]);
  }

  getUnitPrice(product: Product): number {
    return this.productService.getFinalPrice(product);
  }

  getItemSubtotal(item: CartItem): number {
    return Number((this.getUnitPrice(item.product) * item.quantity).toFixed(2));
  }

  getGrandTotal(): number {
    return Number(
      this.itemsSubject.value
        .reduce((sum, item) => sum + this.getItemSubtotal(item), 0)
        .toFixed(2)
    );
  }

  getTotalQuantity(): number {
    return this.itemsSubject.value.reduce((sum, item) => sum + item.quantity, 0);
  }

  submitOrder(customer: OrderCustomerInfo): Observable<OrderConfirmation> {
    const itemsSnapshot = this.itemsSubject.value.map((item) => ({ ...item }));
    const totalAmount = this.getGrandTotal();

    const payload = {
      userId: 1,
      products: itemsSnapshot.map((item) => ({
        id: item.product.id,
        quantity: item.quantity,
      })),
    };

    return this.http.post<DummyJsonCartResponse>(this.cartsApiUrl, payload).pipe(
      map((apiResponse) => ({
        orderId: apiResponse.id,
        customerName: customer.customerName,
        email: customer.email,
        phoneNumber: customer.phoneNumber,
        deliveryAddress: customer.deliveryAddress,
        items: itemsSnapshot,
        totalAmount,
        apiResponse,
      })),
      tap((confirmation) => {
        this.lastOrderConfirmation = confirmation;
        this.clearCart();
      })
    );
  }

  getLastOrderConfirmation(): OrderConfirmation | null {
    return this.lastOrderConfirmation;
  }
}
