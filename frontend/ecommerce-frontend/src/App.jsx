
import { useEffect, useState } from "react";
import "./App.css";

import Heading from "./components/Heading";
import Menubar from "./components/Menubar";
import Mainpage from "./components/Mainpage";
import Login from "./components/Login";
import Register from "./components/Register";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Orders from "./components/Orders";
import OrderDetails from "./components/OrderDetails";
import Account from "./components/Account";

import { logoutUser } from "./services/auth";
import { getUserProfile } from "./services/api";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("access_token"))
  );

  const [profilePhotoUrl, setProfilePhotoUrl] = useState(null);
  const [profileInitial, setProfileInitial] = useState("U");

  // LOAD HEADER PROFILE
  useEffect(() => {
    async function loadHeaderProfile() {
      if (!isLoggedIn) {
        setProfilePhotoUrl(null);
        setProfileInitial("U");
        return;
      }

      try {
        const profile = await getUserProfile();

        setProfilePhotoUrl(profile.profile_photo_url || null);

        setProfileInitial(
          profile.first_name
            ? profile.first_name.charAt(0).toUpperCase()
            : "U"
        );
      } catch (error) {
        console.error("Unable to load header profile:", error);
      }
    }

    loadHeaderProfile();

    function handleProfileUpdated() {
      loadHeaderProfile();
    }

    window.addEventListener("profile-updated", handleProfileUpdated);

    return () => {
      window.removeEventListener("profile-updated", handleProfileUpdated);
    };
  }, [isLoggedIn]);

  useEffect(() => {
    function handleOpenCheckout() {
      setCurrentPage("checkout");
    }

    function handleOpenOrders() {
      setCurrentPage("orders");
    }

    function handleOpenHome() {
      setCurrentPage("home");
    }

    window.addEventListener("open-checkout", handleOpenCheckout);
    window.addEventListener("open-orders", handleOpenOrders);
    window.addEventListener("open-home", handleOpenHome);

    return () => {
      window.removeEventListener("open-checkout", handleOpenCheckout);
      window.removeEventListener("open-orders", handleOpenOrders);
      window.removeEventListener("open-home", handleOpenHome);
    };
  }, []);

  function openPage(page) {
    setCurrentPage(page);
  }

  function handleLoginSuccess() {
    setIsLoggedIn(true);
    setCurrentPage("home");
  }

  function handleRegisterSuccess() {
    setIsLoggedIn(true);
    setCurrentPage("home");
  }

  async function handleLogout() {
    try {
      await logoutUser();
    } finally {
      setIsLoggedIn(false);
      setProfilePhotoUrl(null);
      setProfileInitial("U");
      setCurrentPage("home");
    }
  }

  function handleViewOrder(orderId) {
    setSelectedOrderId(orderId);
    setCurrentPage("order-details");
  }

  return (
    <div className="App">
      <Heading
        onLoginClick={() =>
          openPage(isLoggedIn ? "account" : "login")
        }
        onCartClick={() => openPage("cart")}
        isLoggedIn={isLoggedIn}
        profilePhotoUrl={profilePhotoUrl}
        profileInitial={profileInitial}
      />

      <Menubar />

      {currentPage === "home" && <Mainpage />}

      {currentPage === "login" && (
        <Login
          onLoginSuccess={handleLoginSuccess}
          onRegisterClick={() => openPage("register")}
        />
      )}

      {currentPage === "register" && (
        <Register
          onRegisterSuccess={handleRegisterSuccess}
          onLoginClick={() => openPage("login")}
        />
      )}

      {currentPage === "account" && (
        <Account
          onLogout={handleLogout}
          onOrdersClick={() => openPage("orders")}
        />
      )}

      {currentPage === "cart" && <Cart />}

      {currentPage === "checkout" && <Checkout />}

      {currentPage === "orders" && (
        <Orders onViewOrder={handleViewOrder} />
      )}

      {currentPage === "order-details" && (
        <OrderDetails
          orderId={selectedOrderId}
          onBack={() => setCurrentPage("orders")}
        />
      )}
    </div>
  );
}

export default App;
