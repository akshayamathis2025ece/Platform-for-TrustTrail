import { useState } from "react";

const VerifyProduct = ({ products, updateProduct }) => {
  const [searchId, setSearchId] = useState("");
  const [foundProduct, setFoundProduct] = useState(null);

  const handleSearch = () => {
    const result = products.find(
      (product) =>
        product.id.toLowerCase() === searchId.trim().toLowerCase()
    );

    setFoundProduct(result || null);
  };

  return (
    <div className="page-container">
      <h1>Verify Product</h1>

      <p>Search using the registered Product ID.</p>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter Product ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />

        <button onClick={handleSearch}>Search</button>
      </div>

      {foundProduct ? (
        <div className="product-card">
          <h2>{foundProduct.productName}</h2>

          <p>Product ID: {foundProduct.id}</p>
          <p>Brand: {foundProduct.brand}</p>
          <p>Model: {foundProduct.model}</p>
          <p>Condition: {foundProduct.condition}</p>
          <p>Current Review Status: {foundProduct.status}</p>

          {foundProduct.status === "Pending" ? (
            <button
              onClick={() => {
                updateProduct(foundProduct.id);
                setFoundProduct({
                  ...foundProduct,
                  status: "Reviewed",
                });
              }}
            >
              Mark as Reviewed
            </button>
          ) : (
            <p>Product record has been reviewed.</p>
          )}
        </div>
      ) : (
        searchId && <p>Product not found. Check the Product ID.</p>
      )}
    </div>
  );
};

export default VerifyProduct;