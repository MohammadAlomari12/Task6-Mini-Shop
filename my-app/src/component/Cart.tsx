interface CartProps {
  onClick: () => void;
  count: number;
}

function Cart({ onClick, count }: CartProps) {
  return (
    <button className="cart-toggle" type="button" onClick={onClick}>
        Cart
      <span className="cart-count">{count}</span>
    </button>
  );
}

export default Cart;