import { useEffect, useState } from "react";
import { ProductsList } from "../api/products";
import type IProduct from "../interfaces/IProduct";
import Cart from "./Cart";
import CartShow from "./Cart_Show";
import ProductsCatagories from "./Products_Catagories";
import ProductsPage from "./Products_Page";
import SearchBar from "./Search_bar";
import Pagination from "./Pagination";

export default function MiniShop_MainPage() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [cartItems, setCartItems] = useState<IProduct[]>([]);
  const [showCart, setShowCart] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("beauty");
  const [loadAttempt, setLoadAttempt] = useState(0);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 24;

  useEffect(() => {
    let cancelled = false;

    ProductsList()
      .then((result) => {
        if (!cancelled) {
          setProducts(result.products);
          setCategories([
            ...new Set(result.products.map((product) => product.category)),
          ]);
          setError(null);
        }
      })
      .catch((loadError: unknown) => {
        if (!cancelled) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Could not load products."
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [loadAttempt]);

  const query = searchTerm.trim().toLowerCase();

  // Filter products
  const visibleProducts = products.filter((product) => {
    const matchesSearch =
      !query ||
      [
        product.title,
        product.description,
        product.category,
        product.brand ?? "",
      ].some((value) => value.toLowerCase().includes(query));

    const matchesCategory =
      selectedCategory === "all" ||
      product.category.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  // Calculate pagination
  const numberOfPages = Math.ceil(visibleProducts.length / limit);

  const startIndex = (currentPage - 1) * limit;

  const endIndex = startIndex + limit;

  const paginatedProducts = visibleProducts.slice(startIndex, endIndex);

  const cartCount = cartItems.reduce(
    (total, item) => total + (item.quantity ?? 1),
    0
  );

  const addProductToCart = (product: IProduct) => {
    setCartItems((currentItems) => {
      const existingProduct = currentItems.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity ?? 1) + 1 }
            : item
        );
      }

      return [...currentItems, { ...product, quantity: 1 }];
    });
  };

  const removeProductFromCart = (productId: number) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId)
    );
  };

  const updateProductQuantity = (productId: number, quantity: number) => {
    if (quantity < 1) {
      removeProductFromCart(productId);
      return;
    }

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const retryLoadingProducts = () => {
    setLoading(true);
    setError(null);
    setLoadAttempt((attempt) => attempt + 1);
  };

  const handleSearchChange = (value: string) => {
    setSelectedCategory("all");
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const categoryLabel =
    selectedCategory === "all" ? "All" : selectedCategory;

  return (
    <div className="shop-window">
      <div className={`shop-layout${showCart ? " cart-open" : ""}`}>
        <main className="shop-main">
          <header className="shop-header">
            <h1>
              Mini<span>Shop</span>
            </h1>

            <SearchBar
              value={searchTerm}
              onChange={handleSearchChange}
            />

            <Cart
              count={cartCount}
              onClick={() => setShowCart((visible) => !visible)}
            />
          </header>

          <div className="shop-controls">
            <ProductsCatagories
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={handleCategoryChange}
            />
          </div>

          {!loading && !error && (
            <p className="result-count">
              Showing {paginatedProducts.length} of{" "}
              {visibleProducts.length} products
            </p>
          )}

          {loading && (
            <section className="state-view">
              <span className="loading-spinner" />
              <p>Loading products...</p>
            </section>
          )}

          {!loading && error && (
            <section className="state-view error-state">
              <span className="state-icon">⚠️</span>
              <h2>Something went wrong</h2>
              <p>Couldn’t load products. Please try again.</p>

              <button
                type="button"
                className="secondary-button"
                onClick={retryLoadingProducts}
              >
                Try again
              </button>
            </section>
          )}

          {!loading && !error && visibleProducts.length === 0 && (
            <section className="state-view empty-state">
              <span className="state-icon">🔎</span>
              <h2>No products found</h2>
              <p>
                Nothing matches “{searchTerm || "your filters"}” in{" "}
                <strong>{categoryLabel.toLowerCase()}</strong>
              </p>
            </section>
          )}

          {!loading && !error && paginatedProducts.length > 0 && (
            <>
              <ProductsPage
                products={paginatedProducts}
                cartItems={cartItems}
                onAddToCart={addProductToCart}
              />

              <Pagination
                numberOfPages={numberOfPages}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
              />
            </>
          )}
        </main>

        {showCart && (
          <CartShow
            products={cartItems}
            onClose={() => setShowCart(false)}
            onRemove={removeProductFromCart}
            onQuantityChange={updateProductQuantity}
            onCheckoutComplete={() => setCartItems([])}
          />
        )}
      </div>
    </div>
  );
}