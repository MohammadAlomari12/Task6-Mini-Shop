import type IProduct from "../interfaces/IProduct";
import type {
  IDummyJsonProduct,
  IDummyJsonProductsResponse,
} from "../interfaces/IDummyJson";
import type IProductResults from "../interfaces/IProductResults";

function mapProduct(product: IDummyJsonProduct): IProduct {
  return {
    id: product.id,
    title: product.title,
    description: product.description,
    category: product.category,
    brand: product.brand,
    price: product.price,
    discountPercentage: product.discountPercentage,
    rating: product.rating,
    stock: product.stock,
    imageUrl: product.thumbnail,
  };
}

async function fetchProductResults(url: string): Promise<IProductResults> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Could not load products (${response.status})`);
  }

  const data: IDummyJsonProductsResponse = await response.json();
  return { products: data.products.map(mapProduct), total: data.total };
}

export function ProductsList(): Promise<IProductResults> {
  return fetchProductResults("https://dummyjson.com/products?limit=24");
}

export async function ProductById(id: number): Promise<IProduct | null> {
  if (!Number.isSafeInteger(id) || id < 1) {
    return null;
  }

  const result = await ProductsList();
  return result.products.find((product) => product.id === id) ?? null;
}
