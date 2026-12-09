import { cleanup, render, screen } from "@testing-library/react";
import {
  afterEach,
  beforeEach,
  expect,
  test,
  vi,
} from "vitest";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter, Route, Routes } from "react-router";
import { ProductById } from "../src/api/products";
import type IProduct from "../src/interfaces/IProduct";
import ProductDetailsPage from "../src/component/pages/product_details_page";

vi.mock("../src/api/products", () => ({
  ProductById: vi.fn(),
}));

const product: IProduct = {
  id: 1,
  title: "Wireless Headphones",
  description: "Comfortable over-ear headphones with clear sound.",
  category: "electronics",
  brand: "Northstar",
  price: 79.99,
  rating: 4.5,
  stock: 12,
  imageUrl: "https://example.test/headphones.webp",
};

function renderProductDetails() {
  return render(
    <MemoryRouter initialEntries={["/products/1"]}>
      <Routes>
        <Route path="/products/:id" element={<ProductDetailsPage />} />
      </Routes>
    </MemoryRouter>
  );
}

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

beforeEach(() => {
  vi.mocked(ProductById).mockResolvedValue(product);
});

test("renders product details, image, and a back-to-shop link", async () => {
  renderProductDetails();

  expect(
    await screen.findByRole("heading", { name: product.title })
  ).toBeInTheDocument();
  expect(screen.getByText("$79.99").textContent).toBe("$79.99");
  expect(screen.getByText("electronics").textContent).toBe("electronics");
  expect(screen.getByText(product.description).textContent).toBe(product.description);
  expect(screen.getByText("★ 4.5").textContent).toBe("★ 4.5");
  expect(screen.getByText("Northstar").textContent).toBe("Northstar");
  expect(screen.getByText("12").textContent).toBe("12");

  const image = screen.getByRole("img", { name: product.title });
  expect(image.getAttribute("src")).toBe(product.imageUrl);
  expect(image.getAttribute("alt")).toBe(product.title);

  expect(
    screen.getByRole("link", { name: "Back to shop" })
      .getAttribute("href")
  ).toBe("/");
});

test("shows the loading state while the product request is pending", () => {
  vi.mocked(ProductById).mockReturnValue(new Promise(() => {}));

  renderProductDetails();

  expect(screen.getByText("Loading product...").textContent).toBe("Loading product...");
});

test("shows an error state when the product request fails", async () => {
  vi.mocked(ProductById).mockRejectedValue(new Error("Request failed"));

  renderProductDetails();

  expect(
    await screen.findByRole("heading", { name: "Could not load product" })
  ).toBeInTheDocument();
});

test("shows the not-found state when the product does not exist", async () => {
  vi.mocked(ProductById).mockResolvedValue(null);

  renderProductDetails();

  expect(
    await screen.findByRole("heading", { name: "Product not found" })
  ).toBeInTheDocument();
});
