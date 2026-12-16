
import { getAccessToken } from "./auth";

const API_BASE_URL = "http://127.0.0.1:8000/api";

// ================================
// FETCH ALL PRODUCTS
// ================================
export async function getProducts() {
  const response = await fetch(`${API_BASE_URL}/products/`);

  if (!response.ok) {
    throw new Error("Unable to fetch products.");
  }

  const data = await response.json();

  return Array.isArray(data) ? data : data.results ?? [];
}

// ================================
// GET USER PROFILE
// ================================
export async function getUserProfile() {
  const token = getAccessToken();

  if (!token) {
    throw new Error("Please log in to view your account.");
  }

  const response = await fetch(
    `${API_BASE_URL}/accounts/profile/`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || "Unable to load your profile."
    );
  }

  return data;
}

// ================================
// UPDATE USER PROFILE
// ================================
export async function updateUserProfile(profileData) {
  const token = getAccessToken();

  if (!token) {
    throw new Error("Please log in to update your profile.");
  }

  console.log("PROFILE UPDATE DATA:", profileData);
  console.log("PROFILE UPDATE METHOD: PATCH");

  const response = await fetch(
    `${API_BASE_URL}/accounts/profile/`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      body: JSON.stringify(profileData),
    }
  );

  console.log("PROFILE UPDATE STATUS:", response.status);

  const data = await response.json();

  console.log("PROFILE UPDATE RESPONSE:", data);

  if (!response.ok) {
    const message = Object.values(data)
      .flat()
      .join(" ");

    throw new Error(
      message || "Unable to update your profile."
    );
  }

  return data;
}

// UPLOAD PROFILE PHOTO
export async function uploadProfilePhoto(photoFile) {
  const token = getAccessToken();

  if (!token) {
    throw new Error("Please log in to upload your profile photo.");
  }

  const formData = new FormData();
  formData.append("profile_photo", photoFile);

  const response = await fetch(
    `${API_BASE_URL}/accounts/profile/`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }
  );

  const data = await response.json();

  if (!response.ok) {
    const message = Object.values(data).flat().join(" ");
    throw new Error(message || "Unable to upload profile photo.");
  }

  return data;
}

// REMOVE PROFILE PHOTO
export async function removeProfilePhoto() {
  const token = getAccessToken();

  if (!token) {
    throw new Error("Please log in to remove your profile photo.");
  }

  const response = await fetch(
    `${API_BASE_URL}/accounts/profile/`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        profile_photo: null,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    const message = Object.values(data).flat().join(" ");
    throw new Error(message || "Unable to remove profile photo.");
  }

  return data;
}
