export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  isAvailable: boolean;
  discount: number;
  image: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Laptop',
    price: 850,
    category: 'Electronics',
    isAvailable: true,
    discount: 15,
    image: 'images/laptop.svg',
    description: 'High-performance laptop with Intel Core i7 processor, 16GB RAM, and 512GB NVMe SSD.',
  },
  {
    id: 2,
    name: 'Smartphone',
    price: 450,
    category: 'Electronics',
    isAvailable: true,
    discount: 0,
    image: 'images/smartphone.svg',
    description: 'Sleek 5G smartphone featuring an AMOLED display, triple camera system, and all-day battery.',
  },
  {
    id: 3,
    name: 'Headphones',
    price: 120,
    category: 'Accessories',
    isAvailable: false,
    discount: 10,
    image: 'images/headphones.svg',
    description: 'Wireless over-ear Bluetooth headphones with active noise cancellation and studio-grade sound.',
  },
  {
    id: 4,
    name: 'Smart Watch',
    price: 180,
    category: 'Accessories',
    isAvailable: true,
    discount: 20,
    image: 'images/smartwatch.svg',
    description: 'Water-resistant smart watch with heart-rate tracking, GPS, notifications, and 7-day battery life.',
  },
  {
    id: 5,
    name: 'Tablet',
    price: 300,
    category: 'Electronics',
    isAvailable: false,
    discount: 5,
    image: 'images/tablet.svg',
    description: 'Lightweight 11-inch tablet ideal for streaming, note-taking, reading, and productivity on the go.',
  },
  {
    id: 6,
    name: 'Keyboard',
    price: 65,
    category: 'Accessories',
    isAvailable: true,
    discount: 0,
    image: 'images/keyboard.svg',
    description: 'Tactile mechanical keyboard with customizable RGB backlighting and durable aluminum frame.',
  },
  {
    id: 7,
    name: 'Gaming Mouse',
    price: 45,
    category: 'Accessories',
    isAvailable: true,
    discount: 10,
    image: 'images/mouse.svg',
    description: 'Ergonomic precision gaming mouse with adjustable DPI sensor and programmable side buttons.',
  },
  {
    id: 8,
    name: 'Monitor',
    price: 220,
    category: 'Electronics',
    isAvailable: false,
    discount: 0,
    image: 'images/monitor.svg',
    description: '27-inch Full HD IPS monitor with ultra-thin bezels, 144Hz refresh rate, and eye-care mode.',
  },
];
