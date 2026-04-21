import React, { useEffect, useState } from "react";
import ProductTable from "./ProductTable";

function App() {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch("http://localhost:5003/api/products")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setAllProducts(data); // save original
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // 🔍 SEARCH FUNCTION (IMPORTANT)
  const handleSearch = async () => {
    if (!query) {
      // if empty → show all products again
      setProducts(allProducts);
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5003/api/products/search?query=${query}`
      );

      const data = await res.json();
      setProducts(data);
    } catch (err) {
      setError("Search failed");
    }
  };

  return (
    <div className="container">
      <h1>Product Inventory</h1>

      {/* 🔍 SEARCH UI */}
      <input
        type="text"
        placeholder="Search product..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>

      {/* STATES */}
      {loading && <div className="state">Loading products...</div>}
      {error && <div className="state error">{error}</div>}

      {/* TABLE */}
      {!loading && !error && <ProductTable products={products} />}
    </div>
  );
}

export default App;