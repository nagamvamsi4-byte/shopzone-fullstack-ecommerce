
import { useEffect, useState } from "react";
import {
  getCart,
  updateCartItem,
  removeCartItem,
} from "../services/cart";

function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadCart() {
    try {
      const data = await getCart();
      setCart(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      loadCart();
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  async function handleQuantityChange(itemId, quantity) {
    try {
      await updateCartItem(itemId, quantity);
      await loadCart();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRemove(itemId) {
    try {
      await removeCartItem(itemId);
      await loadCart();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p>Loading cart...</p>;

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  return (
    <main className="cart-container">
      <h1>My Shopping Cart</h1>

      {cart?.items?.length === 0 ? (
        <p>Your shopping cart is empty.</p>
      ) : (
        <>
          {cart?.items?.map((item) => (
            <div className="cart-item" key={item.id}>
              <div>
                <h3>{item.product_name}</h3>
                <p>
                  Price: ₹{Number(item.unit_price).toLocaleString("en-IN")}
                </p>
                <p>
                  Total: ₹{Number(item.total_price).toLocaleString("en-IN")}
                </p>
              </div>

              <div className="cart-controls">
                <button
                  disabled={item.quantity <= 1}
                  onClick={() =>
                    handleQuantityChange(item.id, item.quantity - 1)
                  }
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() =>
                    handleQuantityChange(item.id, item.quantity + 1)
                  }
                >
                  +
                </button>

                <button onClick={() => handleRemove(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="cart-summary">
            <h2>
              Subtotal: ₹
              {Number(cart?.subtotal || 0).toLocaleString("en-IN")}
            </h2>

            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(new Event("open-checkout"));
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </main>
  );
}

export default Cart;
