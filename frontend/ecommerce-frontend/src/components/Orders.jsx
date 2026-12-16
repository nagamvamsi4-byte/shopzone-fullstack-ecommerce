
import { useEffect, useState } from "react";
import { getOrders } from "../services/orders";

function Orders({ onViewOrder }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOrders() {
      try {
        const data = await getOrders();
        setOrders(Array.isArray(data) ? data : data.results ?? []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, []);

  if (loading) return <p>Loading your orders...</p>;

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  return (
    <main className="orders-container">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <p>You haven't placed any orders yet.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article
              className="order-card"
              key={order.id}
              onClick={() => onViewOrder(order.id)}
              style={{ cursor: "pointer" }}
            >
              <h3>Order #{order.order_number}</h3>

              <p>
                Date:{" "}
                {new Date(order.created_at).toLocaleDateString("en-IN")}
              </p>

              <p>Status: {order.status}</p>

              <p>Payment: {order.payment_status}</p>

              <h3>
                Total: ₹
                {Number(order.total_amount).toLocaleString("en-IN")}
              </h3>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onViewOrder(order.id);
                }}
              >
                View Details
              </button>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export default Orders;
