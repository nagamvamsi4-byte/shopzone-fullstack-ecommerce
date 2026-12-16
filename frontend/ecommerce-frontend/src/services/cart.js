
import { getAccessToken } from "./auth";

const API_URL = "http://127.0.0.1:8000/api/cart/";

async function cartRequest(endpoint = "", options = {}) {
  const token = getAccessToken();

  if (!token) {
    throw new Error("Please login to continue.");
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.detail || "Cart request failed.");
  }

  return data;
}

export function getCart() {
  return cartRequest();
}

export function addToCart(productId, quantity = 1) {
  return cartRequest("add/", {
    method: "POST",
    body: JSON.stringify({
      product: productId,
      quantity,
    }),
  });
}

export function updateCartItem(itemId, quantity) {
  return cartRequest(`items/${itemId}/update/`, {
    method: "PATCH",
    body: JSON.stringify({ quantity }),
  });
}

export function removeCartItem(itemId) {
  return cartRequest(`items/${itemId}/remove/`, {
    method: "DELETE",
  });
}
