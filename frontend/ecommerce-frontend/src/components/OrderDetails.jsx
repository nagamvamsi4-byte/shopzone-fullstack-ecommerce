
import { useEffect, useState } from "react";
import { getOrderDetails } from "../services/orders";

function OrderDetails({ orderId, onBack }) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOrder() {
      try {
        const data = await getOrderDetails(orderId);
        setOrder(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadOrder();
  }, [orderId]);

  if (loading) return <p>Loading order details...</p>;

  if (error) {
    return (
      <main className="order-details-container">
        <p className="error-message">{error}</p>
        <button onClick={onBack}>Back to My Orders</button>
      </main>
    );
  }

  if (!order) return null;

  const address = order.shipping_address || {};

  return (
    <main className="order-details-container">
      <button type="button" onClick={onBack}>
        ← Back to My Orders
      </button>

      <h1>Order Details</h1>

      <section className="order-details-card">
        <h2>Order #{order.order_number}</h2>
        <p>
          Order Date:{" "}
          {new Date(order.created_at).toLocaleString("en-IN")}
        </p>
        <p>Status: {order.status}</p>
        <p>Payment Status: {order.payment_status}</p>
        <p>Payment Method: {order.payment_method}</p>
      </section>

      <section className="order-details-card">
        <h2>Products Ordered</h2>

        {order.items?.map((item) => (
          <div className="order-product" key={item.id}>
            {item.product_image && (
              <img
                src={item.product_image}
                alt={item.product_name}
                className="order-product-image"
              />
            )}

            <div>
              <h3>{item.product_name}</h3>
              <p>SKU: {item.sku}</p>
              <p>Quantity: {item.quantity}</p>
              <p>
                Unit Price: ₹
                {Number(item.unit_price).toLocaleString("en-IN")}
              </p>
              <p>
                Total: ₹
                {Number(item.total_price).toLocaleString("en-IN")}
              </p>
            </div>
          </div>
        ))}
      </section>

      <section className="order-details-card">
        <h2>Shipping Address</h2>
        <p>{address.full_name}</p>
        <p>{address.phone}</p>
        <p>{address.address}</p>
        <p>
          {address.city}, {address.state} - {address.postal_code}
        </p>
        <p>{address.country}</p>
      </section>

      <section className="order-details-card">
        <h2>Payment Summary</h2>
        <p>Subtotal: ₹{Number(order.subtotal).toLocaleString("en-IN")}</p>
        <p>
          Shipping: ₹
          {Number(order.shipping_charge).toLocaleString("en-IN")}
        </p>
        <p>Tax: ₹{Number(order.tax_amount).toLocaleString("en-IN")}</p>
        <p>
          Discount: ₹
          {Number(order.discount_amount).toLocaleString("en-IN")}
        </p>
        <h2>
          Grand Total: ₹
          {Number(order.total_amount).toLocaleString("en-IN")}
        </h2>
      </section>
    </main>
  );
}

export default OrderDetails;
