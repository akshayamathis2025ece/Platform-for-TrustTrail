import { useState } from "react";

const VerifyProduct = ({ products = [], updateProduct }) => {
  const [searchId, setSearchId] = useState("");
  const [foundProduct, setFoundProduct] = useState(null);
  const [searchMessage, setSearchMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();

    const enteredId = searchId.trim();

    if (!enteredId) {
      setFoundProduct(null);
      setSearchMessage("Please enter a Product ID.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setFoundProduct(null);
      setSearchMessage("Please login first.");
      return;
    }

    setLoading(true);
    setFoundProduct(null);
    setSearchMessage("");

    try {
      const response = await fetch(
        `http://localhost:5000/api/products/${encodeURIComponent(enteredId)}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Product not found.");
      }

      setFoundProduct(data);
      setSearchMessage("");
    } catch (error) {
      setFoundProduct(null);
      setSearchMessage(
        "Product not found. Please check the Product ID."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReview = async () => {
    if (!foundProduct || foundProduct.status === "Reviewed") {
      return;
    }

    const success = await updateProduct(foundProduct.id);

    if (success) {
      setFoundProduct((prevProduct) => ({
        ...prevProduct,
        status: "Reviewed",
      }));
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Verify Product</h1>
          <p>
            Verify second-hand products using their registered Product ID.
          </p>
        </div>
      </div>

      <div className="verify-container">
        <h2>Product Verification</h2>

        <p>Enter the registered Product ID to check product details.</p>

        <form className="search-box" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Enter Product ID (Example: TT123456)"
            value={searchId}
            onChange={(e) => {
              setSearchId(e.target.value);
              setFoundProduct(null);
              setSearchMessage("");
            }}
          />

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Searching..." : "Search Product"}
          </button>
        </form>

        {searchMessage && (
          <p className="error-message">{searchMessage}</p>
        )}

        {foundProduct && (
          <div className="verification-result">
            <h2>Product Details</h2>

            <div className="verification-info">
              <p><b>Product Name:</b> {foundProduct.productName}</p>
              <p><b>Product ID:</b> {foundProduct.id}</p>
              <p><b>Category:</b> {foundProduct.category}</p>
              <p><b>Brand:</b> {foundProduct.brand}</p>
              <p><b>Model:</b> {foundProduct.model}</p>
              <p><b>Condition:</b> {foundProduct.condition}</p>
              <p><b>Price:</b> ₹{foundProduct.price}</p>
              <p><b>Seller:</b> {foundProduct.seller}</p>

              <p>
                <b>Review Status:</b>{" "}
                <span
                  className={
                    foundProduct.status === "Reviewed"
                      ? "status-reviewed"
                      : "status-pending"
                  }
                >
                  {foundProduct.status || "Pending"}
                </span>
              </p>
            </div>

            {foundProduct.status === "Pending" ? (
              <button
                type="button"
                className="submit-btn"
                onClick={handleReview}
              >
                Mark as Reviewed
              </button>
            ) : (
              <p className="success-message">
                This product has already been reviewed.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyProduct;