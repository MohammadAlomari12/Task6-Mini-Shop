
import { Link, useParams } from "react-router";
import { ProductById } from "../../api/products";
import { useEffect, useState } from "react";
import type IProduct from "../../interfaces/IProduct";

function ProductDetailsPage() {
    const { id } = useParams();
    const [product, setProduct] = useState<IProduct | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) {
            return;
        }

        const controller = new AbortController();

        async function fetchProduct() {
            try {
                setLoading(true);
                setError(null);
                setProduct(null);

                const result = await ProductById(Number(id), controller.signal);

                setProduct(result);
            } catch {
                if (!controller.signal.aborted) {
                    setError("Failed to load product");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchProduct();

        return () => controller.abort();
    }, [id]);

    if (!id) {
        return (
            <main className="product-detail-state">
                <h1>Product not found</h1>
                <p>This product does not exist.</p>
                <Link className="back-button" to="/">Back to shop</Link>
            </main>
        );
    }

    if (loading) {
        return (
            <main className="product-detail-state">
                <p>Loading product...</p>
            </main>
        );
    }

    if (error) {
        return (
            <main className="product-detail-state">
                <h1>Could not load product</h1>
                <p>{error}</p>
                <Link className="back-button" to="/">Back to shop</Link>
            </main>
        );
    }

    if (!product) {
        return (
            <main className="product-detail-state">
                <h1>Product not found</h1>
                <p>This product does not exist.</p>
                <Link className="back-button" to="/">Back to shop</Link>
            </main>
        );
    }

    return (
        <main className="product-detail-main">
            <header className="detail-header">
                <h1 className="detail-logo">MiniShop</h1>
                <Link className="back-button" to="/">Back to shop</Link>
            </header>

            <section className="product-detail-card">
                <div className="product-detail-image">
                    <img src={product.imageUrl} alt={product.title} />
                </div>

                <div className="product-detail-info">
                    <span className="product-detail-category">{product.category}</span>
                    <h2>{product.title}</h2>
                    <p className="detail-price-row">
                        <strong>${product.price.toFixed(2)}</strong>
                        <span>★ {product.rating.toFixed(1)}</span>
                    </p>
                    <p className="product-description">{product.description}</p>

                    <dl className="product-facts">
                        <div className="product-fact">
                            <dt>Brand</dt>
                            <dd>{product.brand || "Not available"}</dd>
                        </div>
                        <div className="product-fact">
                            <dt>Rating</dt>
                            <dd>{product.rating.toFixed(1)}</dd>
                        </div>
                        <div className="product-fact">
                            <dt>Stock</dt>
                            <dd>{product.stock ?? "Not available"}</dd>
                        </div>
                    </dl>
                </div>
            </section>
        </main>
    );
}

export default ProductDetailsPage;
