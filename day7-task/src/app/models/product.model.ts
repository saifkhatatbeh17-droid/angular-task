export interface ProductDimensions {
  width: number;
  height: number;
  depth: number;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  sku?: string;
  weight?: number;
  dimensions?: ProductDimensions;
  warrantyInformation?: string;
  shippingInformation?: string;
  availabilityStatus?: string;
  returnPolicy?: string;
  minimumOrderQuantity?: number;
  tags?: string[];
  thumbnail: string;
  images: string[];
}

export interface DummyJsonProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface ProductUpdatePayload {
  title: string;
  description: string;
  price: number;
  brand: string;
  category: string;
  stock: number;
  discountPercentage: number;
  thumbnail: string;
}

export interface DeletedProductResponse extends Product {
  isDeleted: boolean;
  deletedOn: string;
}
