
const API_BASE_URL = "http://127.0.0.1:8000/api/accounts";

// ================================
// REGISTER USER
// ================================
export async function registerUser(formData) {
  const response = await fetch(`${API_BASE_URL}/register/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...formData,
      email: formData.email.trim(),
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    const message = Object.values(data)
      .flat()
      .join(" ");

    throw new Error(message || "Registration failed.");
  }

  // Automatically log in after registration
  await loginUser(formData.email, formData.password);

  return data;
}

// ================================
// LOGIN USER
// ================================
export async function loginUser(email, password) {
  const cleanEmail = email.trim();

  const response = await fetch(`${API_BASE_URL}/login/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      email: cleanEmail,
      password: password,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || "Login failed. Please check your email and password."
    );
  }

  // Validate JWT tokens
  if (!data.access || !data.refresh) {
    throw new Error("Backend did not return valid JWT tokens.");
  }

  // Store tokens
  localStorage.setItem("access_token", data.access);
  localStorage.setItem("refresh_token", data.refresh);

  console.log("Login successful.");

  return data;
}

// ================================
// LOGOUT USER
// ================================
export async function logoutUser() {
  const access = getAccessToken();
  const refresh = getRefreshToken();

  try {
    if (access && refresh) {
      const response = await fetch(`${API_BASE_URL}/logout/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${access}`,
        },
        body: JSON.stringify({ refresh }),
      });

      if (!response.ok) {
        console.warn("Server-side logout failed.");
      }
    }
  } catch (error) {
    console.error("Logout request failed:", error);
  } finally {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
  }
}

// ================================
// GET ACCESS TOKEN
// ================================
export function getAccessToken() {
  return localStorage.getItem("access_token");
}

// ================================
// GET REFRESH TOKEN
// ================================
export function getRefreshToken() {
  return localStorage.getItem("refresh_token");
}

// ================================
// CHECK AUTHENTICATION
// ================================
export function isAuthenticated() {
  return Boolean(getAccessToken());
}
