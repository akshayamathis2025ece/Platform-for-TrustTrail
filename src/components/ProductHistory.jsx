
import { useState } from "react";

const ProductHistory = ({ products = [] }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(
      products.map((product) => product.category).filter(Boolean)
    ),
  ];

  const filteredProducts = [...products]
    .reverse()
    .filter((product) => {
      const search = searchTerm.toLowerCase();

      const productName = String(product.productName || "").toLowerCase();
      const productId = String(product.id || "").toLowerCase();
      const brand = String(product.brand || "").toLowerCase();

      const matchesSearch =
        productName.includes(search) ||
        productId.includes(search) ||
        brand.includes(search);

      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Product History</h1>
        <p>View and manage registered second-hand products.</p>
      </div>

      <div className="history-controls">
        <input
          type="text"
          placeholder="Search by product name, ID or brand..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "All" ? "All Categories" : category}
            </option>
          ))}
        </select>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <h3>No Products Found</h3>
          <p>
            {products.length === 0
              ? "No products have been registered yet."
              : "Try another search or category."}
          </p>
        </div>
      ) : (
        <div className="table-container">
          <table className="product-table">
            <thead>
              <tr>
                <th>Product ID</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Brand</th>
                <th>Price</th>
                <th>Condition</th>
                <th>Seller</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.productName}</td>
                  <td>{product.category}</td>
                  <td>{product.brand}</td>
                  <td>₹{product.price}</td>
                  <td>{product.condition}</td>
                  <td>{product.seller}</td>

                  <td>
                    <span
                      className={
                        product.status === "Reviewed"
                          ? "status-reviewed"
                          : "status-pending"
                      }
                    >
                      {product.status || "Pending"}
                    </span>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="view-btn"
                      onClick={() =>
                        setSelectedProduct(
                          selectedProduct?.id === product.id
                            ? null
                            : product
                        )
                      }
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedProduct && (
        <div className="product-details">
          <h2>Product Details</h2>

          <p><b>Product ID:</b> {selectedProduct.id}</p>
          <p><b>Product Name:</b> {selectedProduct.productName}</p>
          <p><b>Category:</b> {selectedProduct.category}</p>
          <p><b>Brand:</b> {selectedProduct.brand}</p>
          <p><b>Model:</b> {selectedProduct.model}</p>
          <p><b>Condition:</b> {selectedProduct.condition}</p>
          <p><b>Price:</b> ₹{selectedProduct.price}</p>
          <p><b>Seller:</b> {selectedProduct.seller}</p>
          <p><b>Status:</b> {selectedProduct.status || "Pending"}</p>

          <button
            type="button"
            className="view-btn"
            onClick={() => setSelectedProduct(null)}
          >
            Close Details
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductHistory;
