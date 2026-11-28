import { useState } from "react";
import { useNavigate } from "react-router-dom";
const AddProduct = ({ addProduct }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    productName: "",
    category: "",
    brand: "",
    model: "",
    condition: "",
    price: "",
    seller: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      ...formData,
      id: "TT" + Date.now(),
      status: "Pending",
    };

    addProduct(newProduct);
    navigate("/product-history");
    alert("Product added successfully!");

    setFormData({
      productName: "",
      category: "",
      brand: "",
      model: "",
      condition: "",
      price: "",
      seller: "",
    });
  };

  return (
    <div className="page-container">
      <h1>Add Second-Hand Product</h1>
      <p>Register your used product in TrustTrail.</p>

      <form className="product-form" onSubmit={handleSubmit}>
        <input
          name="productName"
          placeholder="Product Name"
          value={formData.productName}
          onChange={handleChange}
          required
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="Mobile">Mobile</option>
          <option value="Laptop">Laptop</option>
          <option value="Electronics">Electronics</option>
          <option value="Others">Others</option>
        </select>

        <input
          name="brand"
          placeholder="Brand"
          value={formData.brand}
          onChange={handleChange}
          required
        />

        <input
          name="model"
          placeholder="Model"
          value={formData.model}
          onChange={handleChange}
          required
        />

        <select
          name="condition"
          value={formData.condition}
          onChange={handleChange}
          required
        >
          <option value="">Select Condition</option>
          <option value="Like New">Like New</option>
          <option value="Good">Good</option>
          <option value="Average">Average</option>
          <option value="Needs Repair">Needs Repair</option>
        </select>

        <input
          type="number"
          name="price"
          placeholder="Price (₹)"
          value={formData.price}
          onChange={handleChange}
          min="0"
          required
        />

        <input
          name="seller"
          placeholder="Seller Name"
          value={formData.seller}
          onChange={handleChange}
          required
        />

        <button type="submit">Register Product</button>
      </form>
    </div>
  );
};

export default AddProduct;