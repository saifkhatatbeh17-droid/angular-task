import { Product } from './product.model';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderCustomerInfo {
  customerName: string;
  email: string;
  phoneNumber: string;
  deliveryAddress: string;
}

export interface DummyJsonCartProduct {
  id: number;
  title: string;
  price: number;
  quantity: number;
  total: number;
  discountPercentage: number;
  discountedTotal: number;
  thumbnail: string;
}

export interface DummyJsonCartResponse {
  id: number;
  products: DummyJsonCartProduct[];
  total: number;
  discountedTotal: number;
  userId: number;
  totalProducts: number;
  totalQuantity: number;
}

export interface OrderConfirmation {
  orderId: number;
  customerName: string;
  email: string;
  phoneNumber: string;
  deliveryAddress: string;
  items: CartItem[];
  totalAmount: number;
  apiResponse: DummyJsonCartResponse;
}
