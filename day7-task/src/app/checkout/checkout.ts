import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartItem } from '../models/cart.model';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class CheckoutComponent implements OnInit {
  checkoutForm: FormGroup;
  items: CartItem[] = [];
  totalPrice = 0;
  isSubmitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.checkoutForm = this.fb.group({
      customerName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, Validators.minLength(7)]],
      deliveryAddress: ['', [Validators.required, Validators.minLength(5)]],
    });
  }

  ngOnInit(): void {
    this.items = this.cartService.getItems();
    this.totalPrice = this.cartService.getGrandTotal();
  }

  getItemSubtotal(item: CartItem): number {
    return this.cartService.getItemSubtotal(item);
  }

  submitOrder(): void {
    if (this.checkoutForm.invalid || this.items.length === 0) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    this.cartService.submitOrder(this.checkoutForm.value).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.cdr.markForCheck();
        this.router.navigate(['/order-confirmation']);
      },
      error: () => {
        this.isSubmitting = false;
        this.errorMessage = 'Failed to submit your purchase order. Please try again.';
        this.cdr.markForCheck();
      },
    });
  }
}
