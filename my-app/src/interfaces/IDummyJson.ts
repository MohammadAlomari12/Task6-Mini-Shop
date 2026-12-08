export interface IDummyJsonProduct {
  id: number;
  title: string;
  description: string;
  category: string;
  brand?: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  thumbnail: string;
}

export interface IDummyJsonProductsResponse {
  products: IDummyJsonProduct[];
  total: number;
}
