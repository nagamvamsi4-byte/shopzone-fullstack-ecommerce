
import { useEffect, useState } from "react";
import { getProducts } from "../services/api";

function Mainpage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  return (
    <main className="shop-main">

      <section className="hero-section">
        <div>
          <h1>Welcome to ShopZone</h1>
          <h2>Discover Products You'll Love</h2>
          <p>Shop smarter. Live better. Find everything in one place.</p>
          <button type="button">Explore Products</button>
        </div>
      </section>

      <section className="categories-section">
        <h2>Shop by Category</h2>

        <div className="category-grid">
          <div className="category-card">Electronics</div>
          <div className="category-card">Fashion</div>
          <div className="category-card">Home & Living</div>
          <div className="category-card">Accessories</div>
        </div>
      </section>

      <section className="products-section">
        <h2>Featured Products</h2>

        {loading && <p>Loading products...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && products.length === 0 && (
          <p>No products available.</p>
        )}

        <div className="product-grid">
          {products.map((product) => {
            const primaryImage =
              product.images?.find((image) => image.is_primary) ||
              product.images?.[0];

            return (
              <article className="product-card" key={product.id}>
                {primaryImage?.image_url && (
                  <img
                    src={primaryImage.image_url}
                    alt={primaryImage.alt_text || product.name}
                  />
                )}

                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{product.category_name}</p>
                  <h3>₹{Number(product.price).toLocaleString("en-IN")}</h3>

                  <p>
                    {product.stock_quantity > 0
                      ? "In Stock"
                      : "Out of Stock"}
                  </p>

                  <button
                        type="button"
                        disabled={product.stock_quantity <= 0}
                        onClick={async () => {
                            try {
                            const { addToCart } = await import("../services/cart");
                            await addToCart(product.id, 1);
                            alert(`${product.name} added to cart!`);
                            } catch (error) {
                            alert(error.message);
                            }
                        }}
                        >
                        Add to Cart
                    </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

    </main>
  );
}

export default Mainpage;
