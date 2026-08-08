import { useEffect, useMemo, useState } from "react";
import CartItem from "../components/CartItem";

function Cart() {
  const [cart, setCart] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("nexora_cart")) || []);
  }, []);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  );

  const updateCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("nexora_cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("storage"));
  };

  const handleQuantityChange = (id, quantity) => {
    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, quantity } : item,
    );
    updateCart(updatedCart);
  };

  const handleRemove = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    updateCart(updatedCart);
  };

  const handleCheckout = () => {
    setSuccessMessage("Order placed successfully!");
    updateCart([]);
  };

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-lg-8">
          <h1 className="fw-bold">Shopping cart</h1>
          <p className="text-muted">
            Review your selected books and update quantities before checkout.
          </p>

          {cart.length === 0 ? (
            <div className="alert alert-info">
              Your cart is empty. Browse books to add an order.
            </div>
          ) : (
            cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onChangeQuantity={handleQuantityChange}
                onRemove={handleRemove}
              />
            ))
          )}
        </div>
        <div className="col-lg-4">
          <div className="card rounded-4 shadow-sm p-4">
            <h5 className="fw-bold">Order summary</h5>
            <div className="d-flex justify-content-between mt-3">
              <span className="text-muted">Subtotal</span>
              <span className="fw-bold">${total.toFixed(2)}</span>
            </div>
            <div className="d-flex justify-content-between mt-2">
              <span className="text-muted">Shipping</span>
              <span className="fw-bold">Free</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between align-items-center mb-4">
              <span className="fw-bold">Total</span>
              <span className="fs-4 fw-bold">${total.toFixed(2)}</span>
            </div>
            <button
              className="btn btn-brand w-100"
              onClick={handleCheckout}
              disabled={cart.length === 0}
            >
              Proceed to Checkout
            </button>
            {successMessage && (
              <div className="alert alert-success mt-3">{successMessage}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
