
function Menubar() {
  return (
    <nav className="shop-navbar">
      <a href="#" onClick={(e) => {
        e.preventDefault();
        window.dispatchEvent(new Event("open-home"));
      }}>
        Home
      </a>

      <a href="#">Categories</a>

      <a href="#" onClick={(e) => {
        e.preventDefault();
        window.dispatchEvent(new Event("open-home"));
      }}>
        All Products
      </a>

      <a href="#" onClick={(e) => {
        e.preventDefault();
        window.dispatchEvent(new Event("open-orders"));
      }}>
        My Orders
      </a>

      <a href="#">Offers</a>
      <a href="#">Contact</a>
    </nav>
  );
}

export default Menubar;
