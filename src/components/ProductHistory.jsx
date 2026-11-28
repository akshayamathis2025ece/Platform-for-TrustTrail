const ProductHistory = ({ products }) => {
  return (
    <div className="page-container">
      <h1>Product History</h1>
      <p>View registered second-hand products.</p>

      {products.length === 0 ? (
        <p>No product history available.</p>
      ) : (
        <div className="product-list">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <h2>{product.productName}</h2>

              <p><b>Product ID:</b> {product.id}</p>
              <p><b>Category:</b> {product.category}</p>
              <p><b>Brand:</b> {product.brand}</p>
              <p><b>Model:</b> {product.model}</p>
              <p><b>Condition:</b> {product.condition}</p>
              <p><b>Price:</b> ₹{product.price}</p>
              <p><b>Seller:</b> {product.seller}</p>
              <p><b>Status:</b> {product.status}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductHistory;