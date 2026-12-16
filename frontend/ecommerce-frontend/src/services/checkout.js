
import { getAccessToken } from "./auth";

const API_URL = "http://127.0.0.1:8000/api/orders/checkout/";

export async function placeOrder(checkoutData) {
  const token = getAccessToken();

  if (!token) {
    throw new Error("Please login before placing an order.");
  }

  const shippingAddress = {
    full_name: checkoutData.full_name,
    phone: checkoutData.phone,
    address: checkoutData.address,
    city: checkoutData.city,
    state: checkoutData.state,
    postal_code: checkoutData.postal_code,
    country: "India",
  };

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      payment_method: checkoutData.payment_method,
      shipping_address: shippingAddress,
      billing_address: shippingAddress,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error || data.detail || "Unable to place your order."
    );
  }

  return data;
}
