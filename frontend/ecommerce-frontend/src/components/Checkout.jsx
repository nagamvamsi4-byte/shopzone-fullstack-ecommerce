
import { useState } from "react";
import { placeOrder } from "../services/checkout";

function Checkout() {
  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postal_code: "",
    payment_method: "COD",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState(null);

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const data = await placeOrder(form);
      setOrder(data.order);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (order) {
    return (
      <main className="checkout-container">
        <h1>Order Placed Successfully!</h1>
        <p>Order Number: {order.order_number}</p>
        <p>Status: {order.status}</p>
        <p>
          Total: ₹
          {Number(order.total_amount).toLocaleString("en-IN")}
        </p>
      </main>
    );
  }

  return (
    <main className="checkout-container">
      <h1>Checkout</h1>

      <form className="checkout-form" onSubmit={handleSubmit}>
        <h2>Shipping Details</h2>

        <input name="full_name" placeholder="Full Name" value={form.full_name} onChange={handleChange} required />

        <input name="phone" type="tel" placeholder="Phone Number" value={form.phone} onChange={handleChange} required />

        <textarea name="address" placeholder="Complete Address" value={form.address} onChange={handleChange} required />

        <input name="city" placeholder="City" value={form.city} onChange={handleChange} required />

        <input name="state" placeholder="State" value={form.state} onChange={handleChange} required />

        <input name="postal_code" placeholder="PIN Code" value={form.postal_code} onChange={handleChange} required />

        <h2>Payment Method</h2>

        <select name="payment_method" value={form.payment_method} onChange={handleChange}>
          <option value="COD">Cash on Delivery</option>
          <option value="UPI">UPI</option>
          <option value="CARD">Credit / Debit Card</option>
          <option value="NET_BANKING">Net Banking</option>
          <option value="WALLET">Wallet</option>
        </select>

        {error && <p className="error-message">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      </form>
    </main>
  );
}

export default Checkout;
