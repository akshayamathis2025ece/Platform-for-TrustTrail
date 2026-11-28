const Dashboard = ({ products }) => {
  const totalProducts = products.length;

  const reviewedProducts = products.filter(
    (product) => product.status === "Reviewed"
  ).length;

  const pendingProducts = totalProducts - reviewedProducts;

  return (
    <div className="dashboard">
      <h1>Product Dashboard</h1>
      <p>Welcome to TrustTrail!</p>

      <div className="summary">
        <div className="summary-card">
          <h3>Total Products</h3>
          <h2>{totalProducts}</h2>
        </div>

        <div className="summary-card">
          <h3>Pending Review</h3>
          <h2>{pendingProducts}</h2>
        </div>

        <div className="summary-card">
          <h3>Reviewed Products</h3>
          <h2>{reviewedProducts}</h2>
        </div>
      </div>

      <h2>Recent Products</h2>

      {products.length === 0 ? (
        <p>No products added yet.</p>
      ) : (
        products.slice(-3).map((product) => (
          <div className="product-card" key={product.id}>
            <h3>{product.productName}</h3>
            <p>Brand: {product.brand}</p>
            <p>Product ID: {product.id}</p>
            <p>Status: {product.status}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Dashboard;