import { useState } from "react";
import type IProduct from "../interfaces/IProduct";
import CheckOutForm from "./CheckOutForm";

interface CartShowProps {
  products: IProduct[];
  onClose: () => void;
  onRemove: (productId: number) => void;
  onQuantityChange: (productId: number, quantity: number) => void;
  onCheckoutComplete: () => void;
}

function CartShow({
  products,
  onClose,
  onRemove,
  onQuantityChange,
  onCheckoutComplete,
}: CartShowProps) {
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const subtotal = products.reduce(
    (total, product) => total + product.price * (product.quantity ?? 1),
    0,
  );
  const discounts = products.reduce(
    (total, product) =>
      total + product.price * (product.quantity ?? 1) * (product.discountPercentage ?? 0) / 100,
    0,
  );

  return (
    <aside className="cart-panel">
      <header className="cart-header">
        <h2>
          {showCheckoutForm
            ? "Checkout"
            : `Your cart (${products.reduce((count, item) => count + (item.quantity ?? 1), 0)})`}
        </h2>
        <button
          className="close-cart"
          type="button"
          aria-label="Close cart"
          onClick={onClose}
        >
          ×
        </button>
      </header>
      {showCheckoutForm ? (
        <CheckOutForm
          total={subtotal - discounts}
          onCancel={() => setShowCheckoutForm(false)}
          onComplete={onCheckoutComplete}
        />
      ) : (
        <>
          {products.length > 0 ? (
            <ul className="cart-items">
              {products.map((product) => {
                const quantity = product.quantity ?? 1;

                return (
                  <li className="cart-item" key={product.id}>
                    <img src={product.imageUrl} alt="" />
                    <div className="cart-item-info">
                      <strong>{product.title}</strong>
                      <span>${product.price.toFixed(2)} each</span>
                      <div className="quantity-controls">
                        <button
                          type="button"
                          aria-label={`Decrease ${product.title} quantity`}
                          onClick={() => onQuantityChange(product.id, quantity - 1)}
                        >
                          −
                        </button>
                        <span>{quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${product.title} quantity`}
                          onClick={() => onQuantityChange(product.id, quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="cart-item-total">
                      <strong>${(product.price * quantity).toFixed(2)}</strong>
                      <button type="button" onClick={() => onRemove(product.id)}>
                        Remove
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="cart-empty">Your cart is empty.</p>
          )}
          <div className="cart-summary">
            <p><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></p>
            <p className="discount-line"><span>Discounts</span><span>−${discounts.toFixed(2)}</span></p>
            <p className="cart-total"><strong>Total</strong><strong>${(subtotal - discounts).toFixed(2)}</strong></p>
            <button
              className="checkout-button"
              type="button"
              disabled={products.length === 0}
              onClick={() => setShowCheckoutForm(true)}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </aside>
  );
}

export default CartShow;