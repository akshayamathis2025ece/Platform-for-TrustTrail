import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddProduct = ({ addProduct }) => {
  const navigate = useNavigate();

  const initialFormData = {
    productName: "",
    category: "",
    brand: "",
    model: "",
    condition: "",
    price: "",
    seller: "",
  };

  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    const newProduct = {
      ...formData,
      productName: formData.productName.trim(),
      brand: formData.brand.trim(),
      model: formData.model.trim(),
      seller: formData.seller.trim(),
      price: Number(formData.price),
    };

    try {
      const response = await fetch(
        "http://localhost:5000/api/products/add",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(newProduct),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Product addition failed");
      }

      addProduct(data.product);
      setFormData(initialFormData);

      alert("Product added successfully!");
      navigate("/product-history");

    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Add Second-Hand Product</h1>
        <p>Register your used product in TrustTrail.</p>
      </div>

      <form className="product-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Product Name</label>
          <input name="productName" placeholder="Enter product name"
            value={formData.productName} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select name="category" value={formData.category}
            onChange={handleChange} required>
            <option value="">Select Category</option>
            <option value="Mobile">Mobile</option>
            <option value="Laptop">Laptop</option>
            <option value="Electronics">Electronics</option>
            <option value="Others">Others</option>
          </select>
        </div>

        <div className="form-group">
          <label>Brand</label>
          <input name="brand" placeholder="Enter brand"
            value={formData.brand} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Model</label>
          <input name="model" placeholder="Enter model"
            value={formData.model} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Product Condition</label>
          <select name="condition" value={formData.condition}
            onChange={handleChange} required>
            <option value="">Select Condition</option>
            <option value="Like New">Like New</option>
            <option value="Good">Good</option>
            <option value="Average">Average</option>
            <option value="Needs Repair">Needs Repair</option>
          </select>
        </div>

        <div className="form-group">
          <label>Price (₹)</label>
          <input type="number" name="price" placeholder="Enter price"
            value={formData.price} onChange={handleChange}
            min="0" required />
        </div>

        <div className="form-group">
          <label>Seller Name</label>
          <input name="seller" placeholder="Enter seller name"
            value={formData.seller} onChange={handleChange} required />
        </div>

        <button type="submit" className="submit-btn">
          Register Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;