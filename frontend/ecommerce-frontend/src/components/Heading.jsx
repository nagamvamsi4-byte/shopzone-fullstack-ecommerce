
function Heading({
  onLoginClick,
  onCartClick,
  isLoggedIn,
  profilePhotoUrl,
  profileInitial,
}) {
  return (
    <header className="shop-header">

      <div className="logo">
        Shop<span>Zone</span>
      </div>

      <div className="header-search">
        <input
          type="text"
          placeholder="Search for products, brands and more..."
        />

        <button type="button">
          Search
        </button>
      </div>

      <div className="header-actions">

        <button
          type="button"
          className="header-account-button"
          onClick={onLoginClick}
        >
          {isLoggedIn && (
            profilePhotoUrl ? (
              <img
                src={profilePhotoUrl}
                alt="Profile"
                className="header-profile-photo"
              />
            ) : (
              <span className="header-profile-placeholder">
                {profileInitial || "U"}
              </span>
            )
          )}

          {isLoggedIn ? "My Account" : "Login"}
        </button>

        <button
          type="button"
          onClick={onCartClick}
        >
          🛒 Cart
        </button>

      </div>
    </header>
  );
}

export default Heading;
