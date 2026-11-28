import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>TrustTrail</h2>

      <div className="nav-links">
        <Link to="/dashboard">Home</Link>
        <Link to="/add-product">Add Product</Link>
        <Link to="/product-history">History</Link>
        <Link to="/verify-product">Verify</Link>
      </div>
    </nav>
  );
};

export default Navbar;