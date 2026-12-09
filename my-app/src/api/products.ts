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

async function fetchProductResults(
  url: string,
  signal?: AbortSignal,
): Promise<IProductResults> {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Could not load products (${response.status})`);
  }

  const data: IDummyJsonProductsResponse = await response.json();
  return { products: data.products.map(mapProduct), total: data.total };
}

export function ProductsList(signal?: AbortSignal): Promise<IProductResults> {
  return fetchProductResults("https://dummyjson.com/products?limit=10000", signal);
}

export async function ProductById(
  id: number,
  signal?: AbortSignal,
): Promise<IProduct | null> {
  if (!Number.isSafeInteger(id) || id < 1) {
    return null;
  }

  const result = await ProductsList(signal);
  return result.products.find((product) => product.id === id) ?? null;
}
