
import { useEffect, useState } from "react";

import {
  getUserProfile,
  updateUserProfile,
  uploadProfilePhoto,
  removeProfilePhoto,
} from "../services/api";

function Account({ onLogout, onOrdersClick }) {
  const [profile, setProfile] = useState(null);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone_number: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [removingPhoto, setRemovingPhoto] = useState(false);

  const [error, setError] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [success, setSuccess] = useState("");

  // LOAD PROFILE
  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await getUserProfile();

        setProfile(data);

        setFormData({
          first_name: data.first_name || "",
          last_name: data.last_name || "",
          phone_number: data.phone_number || "",
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  // HANDLE INPUT CHANGES
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // UPLOAD PROFILE PHOTO
  async function handlePhotoUpload(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    setPhotoError("");
    setSuccess("");

    if (!file.type.startsWith("image/")) {
      setPhotoError("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setPhotoError("Image size must be 5 MB or less.");
      event.target.value = "";
      return;
    }

    setUploadingPhoto(true);

    try {
      const updatedProfile = await uploadProfilePhoto(file);

      setProfile(updatedProfile);

      window.dispatchEvent(
        new Event("profile-updated")
      );

      setSuccess("Profile photo uploaded successfully!");
    } catch (err) {
      setPhotoError(err.message);
    } finally {
      setUploadingPhoto(false);
      event.target.value = "";
    }
  }

  // REMOVE PROFILE PHOTO
  async function handleRemovePhoto() {
    if (!window.confirm("Are you sure you want to remove your profile photo?")) {
      return;
    }

    setRemovingPhoto(true);
    setPhotoError("");
    setSuccess("");

    try {
      const updatedProfile = await removeProfilePhoto();

      setProfile(updatedProfile);

      window.dispatchEvent(
        new Event("profile-updated")
      );

      setSuccess("Profile photo removed successfully!");
    } catch (err) {
      setPhotoError(err.message);
    } finally {
      setRemovingPhoto(false);
    }
  }

  // CANCEL EDITING
  function handleCancel() {
    setFormData({
      first_name: profile.first_name || "",
      last_name: profile.last_name || "",
      phone_number: profile.phone_number || "",
    });

    setEditing(false);
    setError("");
    setSuccess("");
  }

  // SAVE PROFILE
  async function handleSave(event) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const updatedProfile = await updateUserProfile(formData);

      setProfile(updatedProfile);

      setFormData({
        first_name: updatedProfile.first_name || "",
        last_name: updatedProfile.last_name || "",
        phone_number: updatedProfile.phone_number || "",
      });

      setEditing(false);
      setSuccess("Profile updated successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  // LOADING
  if (loading) {
    return (
      <section className="account-container">
        <p>Loading account information...</p>
      </section>
    );
  }

  // PROFILE ERROR
  if (!profile) {
    return (
      <section className="account-container">
        <p className="error-message">
          {error || "Unable to load your profile."}
        </p>
      </section>
    );
  }

  return (
    <section className="account-container">

      <h2>My Account</h2>

      <div className="account-profile">

        <h3>Personal Information</h3>

        {/* PROFILE PHOTO */}

        <div className="profile-photo-section">

          {profile.profile_photo_url ? (
            <img
              src={profile.profile_photo_url}
              alt="Profile"
              className="profile-photo"
            />
          ) : (
            <div className="profile-photo-placeholder">
              {profile.first_name
                ? profile.first_name.charAt(0).toUpperCase()
                : "U"}
            </div>
          )}

          <div className="profile-photo-controls">

            <label htmlFor="profile-photo-input">
              {uploadingPhoto ? "Uploading..." : "Upload Profile Photo"}
            </label>

            <input
              id="profile-photo-input"
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              disabled={uploadingPhoto || removingPhoto}
            />

            {profile.profile_photo_url && (
              <button
                type="button"
                onClick={handleRemovePhoto}
                disabled={uploadingPhoto || removingPhoto}
              >
                {removingPhoto ? "Removing..." : "Remove Photo"}
              </button>
            )}

            <small>
              JPG, PNG or other image formats. Maximum 5 MB.
            </small>

            {photoError && (
              <p className="error-message">{photoError}</p>
            )}

          </div>

        </div>

        {error && (
          <p className="error-message">{error}</p>
        )}

        {success && (
          <p className="success-message">{success}</p>
        )}

        {/* PROFILE DISPLAY */}

        {!editing ? (
          <>

            <p>
              <strong>Customer ID:</strong> {profile.id}
            </p>

            <p>
              <strong>First Name:</strong>{" "}
              {profile.first_name || "Not provided"}
            </p>

            <p>
              <strong>Last Name:</strong>{" "}
              {profile.last_name || "Not provided"}
            </p>

            <p>
              <strong>Email:</strong> {profile.email}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {profile.phone_number || "Not provided"}
            </p>

            <p>
              <strong>Account Role:</strong> {profile.role}
            </p>

            <p>
              <strong>Joined:</strong>{" "}
              {new Date(profile.date_joined).toLocaleDateString("en-IN")}
            </p>

            <button
              type="button"
              onClick={() => {
                setEditing(true);
                setError("");
                setSuccess("");
              }}
            >
              Edit Profile
            </button>

          </>
        ) : (

          <form onSubmit={handleSave}>

            <p>
              <strong>Customer ID:</strong> {profile.id}
            </p>

            <p>
              <strong>Email:</strong> {profile.email}
            </p>

            <p>
              <strong>Account Role:</strong> {profile.role}
            </p>

            <div>
              <label htmlFor="first_name">First Name</label>

              <input
                id="first_name"
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                maxLength={150}
              />
            </div>

            <div>
              <label htmlFor="last_name">Last Name</label>

              <input
                id="last_name"
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                maxLength={150}
              />
            </div>

            <div>
              <label htmlFor="phone_number">Phone Number</label>

              <input
                id="phone_number"
                type="tel"
                name="phone_number"
                value={formData.phone_number}
                onChange={handleChange}
                maxLength={15}
              />
            </div>

            <button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              onClick={handleCancel}
              disabled={saving}
            >
              Cancel
            </button>

          </form>
        )}

      </div>

      {/* ACCOUNT ACTIONS */}

      <div className="account-actions">

        <button type="button" onClick={onOrdersClick}>
          My Orders
        </button>

        <button type="button" onClick={onLogout}>
          Logout
        </button>

      </div>

    </section>
  );
}

export default Account;
