
import { Link } from "react-router-dom";

const Dashboard = ({ products }) => {
  const totalProducts = products.length;

  const reviewedProducts = products.filter(
    (product) => product.status === "Reviewed"
  ).length;

  const pendingProducts = totalProducts - reviewedProducts;

  const recentProducts = [...products].slice(-5).reverse();

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <div>
          <h1>Product Dashboard</h1>
          <p>Welcome to TrustTrail! Track your second-hand products.</p>
        </div>

        <Link to="/add-product" className="add-product-btn">
          + Add Product
        </Link>
      </div>

      <div className="summary">

        <div className="summary-card total-card">
          <h3>Total Products</h3>
          <h2>{totalProducts}</h2>
          <p>All registered products</p>
        </div>

        <div className="summary-card pending-card">
          <h3>Pending Review</h3>
          <h2>{pendingProducts}</h2>
          <p>Waiting for verification</p>
        </div>

        <div className="summary-card reviewed-card">
          <h3>Reviewed Products</h3>
          <h2>{reviewedProducts}</h2>
          <p>Successfully reviewed</p>
        </div>

      </div>

      <div className="recent-section">

        <div className="section-header">
          <h2>Recent Products</h2>

          <Link to="/product-history">
            View All
          </Link>
        </div>

        {recentProducts.length === 0 ? (
          <div className="empty-state">
            <h3>No Products Yet</h3>
            <p>Start by registering your first second-hand product.</p>

            <Link to="/add-product" className="add-product-btn">
              Register Product
            </Link>
          </div>
        ) : (

          <div className="recent-products">

            {recentProducts.map((product) => (
              <div className="product-card" key={product.id}>

                <div>
                  <h3>{product.productName}</h3>
                  <p>Brand: {product.brand}</p>
                  <p>Product ID: {product.id}</p>
                </div>

                <span
                  className={
                    product.status === "Reviewed"
                      ? "status-reviewed"
                      : "status-pending"
                  }
                >
                  {product.status}
                </span>

              </div>
            ))}

          </div>

        )}

      </div>

    </div>
  );
};

export default Dashboard;
