
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Notify App.jsx that logout happened
    window.dispatchEvent(new Event("authChange"));

    alert("Logged out successfully!");

    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar">
      <h2>TrustTrail</h2>

      <div className="nav-links">
        <Link to="/dashboard">Home</Link>
        <Link to="/add-product">Add Product</Link>
        <Link to="/product-history">History</Link>
        <Link to="/verify-product">Verify</Link>

        <button type="button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
