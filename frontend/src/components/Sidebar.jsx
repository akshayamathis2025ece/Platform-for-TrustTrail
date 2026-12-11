import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h2>Menu</h2>

      <Link to="/dashboard">Dashboard</Link>
      <Link to="/add-product">Add Product</Link>
      <Link to="/product-history">Product History</Link>
      <Link to="/verify-product">Verify Product</Link>
      <Link to="/">Logout</Link>
    </aside>
  );
};

export default Sidebar;