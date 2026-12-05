import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'laptop - gaming series',
      description: 'Powerful gaming laptop with Core i7 processor, 16GB RAM, and RTX graphics card.',
      price: 1000,
      category: 'laptops',
      image: 'images/laptop.svg',
      isAvailable: true,
      discount: 0.2,
    },
    {
      id: 2,
      name: 'ultrabook pro 14',
      description: 'Slim and lightweight laptop built for students, developers, and everyday office work.',
      price: 850,
      category: 'laptops',
      image: 'images/laptop.svg',
      isAvailable: true,
      discount: 0.15,
    },
    {
      id: 3,
      name: 'student notebook 15',
      description: 'Affordable laptop with Full HD screen and long battery life for studying.',
      price: 520,
      category: 'laptops',
      image: 'images/laptop.svg',
      isAvailable: false,
      discount: 0,
    },
    {
      id: 4,
      name: 'smartphone x pro',
      description: 'Fast 5G smartphone with bright AMOLED display, triple camera, and fast charging.',
      price: 650,
      category: 'smartphones',
      image: 'images/smartphone.svg',
      isAvailable: true,
      discount: 0.1,
    },
    {
      id: 5,
      name: 'smart tablet 11',
      description: 'Portable 11-inch tablet great for reading, video calls, and entertainment.',
      price: 340,
      category: 'smartphones',
      image: 'images/tablet.svg',
      isAvailable: false,
      discount: 0,
    },
    {
      id: 6,
      name: 'wireless headphones',
      description: 'Comfortable Bluetooth headphones with clear sound and active noise cancellation.',
      price: 120,
      category: 'accessories',
      image: 'images/headphones.svg',
      isAvailable: true,
      discount: 0.1,
    },
    {
      id: 7,
      name: 'smart watch fit',
      description: 'Water-resistant smart watch that tracks steps, heart rate, and phone alerts.',
      price: 180,
      category: 'accessories',
      image: 'images/smartwatch.svg',
      isAvailable: true,
      discount: 0.25,
    },
    {
      id: 8,
      name: 'mechanical keyboard',
      description: 'Durable mechanical keyboard with soft RGB lighting and responsive keys.',
      price: 75,
      category: 'accessories',
      image: 'images/keyboard.svg',
      isAvailable: true,
      discount: 0,
    },
    {
      id: 9,
      name: 'gaming mouse rgb',
      description: 'High precision gaming mouse with adjustable DPI and comfortable grip.',
      price: 55,
      category: 'gaming',
      image: 'images/mouse.svg',
      isAvailable: true,
      discount: 0.15,
    },
    {
      id: 10,
      name: 'gaming monitor 144hz',
      description: '27-inch smooth gaming monitor with fast refresh rate and sharp colors.',
      price: 280,
      category: 'gaming',
      image: 'images/monitor.svg',
      isAvailable: false,
      discount: 0.2,
    },
    {
      id: 11,
      name: 'smart air purifier',
      description: 'Quiet home air purifier with HEPA filter to keep rooms fresh and clean.',
      price: 190,
      category: 'home appliances',
      image: 'images/appliance.svg',
      isAvailable: true,
      discount: 0.1,
    },
    {
      id: 12,
      name: 'robot vacuum cleaner',
      description: 'Automatic smart vacuum cleaner that maps rooms and cleans floors easily.',
      price: 310,
      category: 'home appliances',
      image: 'images/appliance.svg',
      isAvailable: true,
      discount: 0.3,
    },
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find((product) => product.id === id);
  }

  getFinalPrice(product: Product): number {
    return product.price - product.price * product.discount;
  }
}
