export default interface IProduct {
  id: number;
  title: string;
  description: string;
  category: string;
  brand?: string;
  price: number;
  discountPercentage?: number;
  rating: number;
  stock?: number;
  imageUrl: string;
  quantity?: number;
}
