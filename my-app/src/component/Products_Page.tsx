import { Link } from "react-router";
import type IProduct from "../interfaces/IProduct";

interface ProductsPageProps {
    products: IProduct[];
    cartItems: IProduct[];
    onAddToCart: (product: IProduct) => void;
}

function ProductsPage({ products, cartItems, onAddToCart }: ProductsPageProps) {
    return (
        <div className="product-grid">
                {products.map((product) => {
                    const discountPercentage = product.discountPercentage ?? 0;
                    const cartQuantity = cartItems.find((item) => item.id === product.id)?.quantity ?? 0;

                    return (
                    <article className="product-card" key={product.id}>
                        <div className="product-image">
                            {Math.round(discountPercentage) > 0 && (
                                <span className="discount-badge">-{Math.round(discountPercentage)}%</span>
                            )}
                            <Link to={`/products/${product.id}`}>
                                <img src={product.imageUrl} alt={product.title} />
                            </Link>
                        </div>
                        <div className="product-details">
                            <span className="product-category">{product.category}</span>
                            <h2>
                                <Link className="product-title-link" to={`/products/${product.id}`}>
                                    {product.title}
                                </Link>
                            </h2>
                            <div className="product-price-row">
                                <strong>${product.price.toFixed(2)}</strong>
                                {Math.round(discountPercentage) > 0 ? (
                                    <del>
                                        ${(product.price / (1 - discountPercentage / 100)).toFixed(2)}
                                    </del>
                                ) : null}
                                <span className="product-rating">★ {product.rating.toFixed(1)}</span>
                            </div>
                            <button
                                className={cartQuantity > 0 ? "add-button is-in-cart" : "add-button"}
                                type="button"
                                onClick={() => onAddToCart(product)}
                            >
                                {cartQuantity > 0
                                    ? `In cart · ${cartQuantity}`
                                    : "Add to cart"}
                            </button>
                        </div>
                    </article>
                    );
                })}
        </div>
    )
}
export default ProductsPage