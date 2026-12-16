
import { getAccessToken } from "./auth";

const API_URL = "http://127.0.0.1:8000/api/orders/";

async function orderRequest(endpoint = "") {
  const token = getAccessToken();

  if (!token) {
    throw new Error("Please login to view your orders.");
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error || data.detail || "Unable to fetch orders."
    );
  }

  return data;
}

export function getOrders() {
  return orderRequest();
}

export function getOrderDetails(orderId) {
  return orderRequest(`${orderId}/`);
}
