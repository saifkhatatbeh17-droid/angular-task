import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  storeName = 'ElectroShop';
  cartCount = 0;

  constructor(
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cartCount = this.cartService.getTotalQuantity();
    this.cartService.items$.subscribe(() => {
      this.cartCount = this.cartService.getTotalQuantity();
      this.cdr.markForCheck();
    });
  }
}
