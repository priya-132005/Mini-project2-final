import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import "./Home.css";

function Home({ addToCart }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <div className="filters">
        <div className="search-container">
          <span className="search-icon">🔍</span>

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-bar"
          />
        </div>

        <div className="category-buttons">
          <button onClick={() => setCategory("All")}>
            All
          </button>

          <button onClick={() => setCategory("Home Essentials")}>
            Home
          </button>

          <button onClick={() => setCategory("Electronics")}>
            Electronics
          </button>

          <button onClick={() => setCategory("Fashion")}>
            Fashion
          </button>

          <button onClick={() => setCategory("Fitness")}>
            Fitness
          </button>

          <button onClick={() => setCategory("Books")}>
            Books
          </button>
        </div>
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </>
  );
}

export default Home;