import { Component, OnDestroy, OnInit, signal } from '@angular/core';

export interface Category {
  id: number;
  name: string;
  description: string;
  itemCount: number;
  image: string;
}

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class CategoriesComponent implements OnInit, OnDestroy {
  categories = signal<Category[]>([]);
  isLoading = signal<boolean>(true);
  private timerId?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.isLoading.set(true);

    this.timerId = setTimeout(() => {
      this.categories.set([
        {
          id: 1,
          name: 'Electronics',
          description: 'Explore high-performance laptops, smartphones, tablets, and Full HD monitors.',
          itemCount: 4,
          image: 'images/laptop.svg',
        },
        {
          id: 2,
          name: 'Accessories',
          description: 'Browse wireless headphones, smart watches, mechanical keyboards, and mice.',
          itemCount: 4,
          image: 'images/headphones.svg',
        },
        {
          id: 3,
          name: 'Smartphones & Tablets',
          description: 'Stay connected everywhere with portable 5G phones and lightweight tablets.',
          itemCount: 2,
          image: 'images/smartphone.svg',
        },
        {
          id: 4,
          name: 'Smart Wearables',
          description: 'Track fitness, notifications, and daily health goals right from your wrist.',
          itemCount: 1,
          image: 'images/smartwatch.svg',
        },
        {
          id: 5,
          name: 'Gaming & Peripherals',
          description: 'Upgrade your desk with precision gaming mice, RGB keyboards, and fast displays.',
          itemCount: 3,
          image: 'images/mouse.svg',
        },
      ]);
      this.isLoading.set(false);
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.timerId) {
      clearTimeout(this.timerId);
    }
  }
}
