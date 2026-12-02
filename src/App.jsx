
import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Signup from "./components/Signup";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import AddProduct from "./components/AddProduct";
import ProductHistory from "./components/ProductHistory";
import VerifyProduct from "./components/VerifyProduct";
import Login from "./components/Login";

import "./App.css";

const App = () => {
  const [products, setProducts] = useState([]);
  const [token, setToken] = useState(() =>
    localStorage.getItem("token")
  );

  // Listen for login and logout changes
  useEffect(() => {
    const handleAuthChange = () => {
      setToken(localStorage.getItem("token"));
    };

    window.addEventListener("authChange", handleAuthChange);

    return () => {
      window.removeEventListener("authChange", handleAuthChange);
    };
  }, []);

  // Fetch products from MongoDB
  useEffect(() => {
    if (!token) {
      setProducts([]);
      return;
    }

    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/products",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, [token]);

  // Add product
  const addProduct = (product) => {
    setProducts((prevProducts) => [product, ...prevProducts]);
  };

  // Update product status
  const updateProduct = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/products/${id}/review`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Update failed");
      }

      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product.id === id ? data.product : product
        )
      );

      return true;
    } catch (error) {
      console.error("Error updating product:", error);
      alert(error.message);
      return false;
    }
  };

  // Routes when user is NOT logged in
  if (!token) {
    return (
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />
      </Routes>
    );
  }

  // Routes when user IS logged in
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={<Navigate to="/dashboard" replace />}
      />

      <Route
        path="/*"
        element={
          <>
            <Navbar />

            <div className="layout">
              <Sidebar />

              <div className="main-content">
                <Routes>
                  <Route
                    path="dashboard"
                    element={<Dashboard products={products} />}
                  />

                  <Route
                    path="add-product"
                    element={<AddProduct addProduct={addProduct} />}
                  />

                  <Route
                    path="product-history"
                    element={<ProductHistory products={products} />}
                  />

                  <Route
                    path="verify-product"
                    element={
                      <VerifyProduct
                        products={products}
                        updateProduct={updateProduct}
                      />
                    }
                  />

                  <Route
                    path="*"
                    element={<Navigate to="/dashboard" replace />}
                  />
                </Routes>
              </div>
            </div>
          </>
        }
      />
    </Routes>
  );
};

export default App;
