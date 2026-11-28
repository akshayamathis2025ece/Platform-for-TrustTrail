
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Signup from "./components/Signup";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import AddProduct from "./components/AddProduct";
import ProductHistory from "./components/ProductHistory";
import VerifyProduct from "./components/VerifyProduct";

import "./App.css";

const App = () => {

  // Load saved products from localStorage
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("trusttrailProducts");

    return savedProducts ? JSON.parse(savedProducts) : [];
  });

  // Save products whenever the products state changes
  useEffect(() => {
    localStorage.setItem(
      "trusttrailProducts",
      JSON.stringify(products)
    );
  }, [products]);

  // Add new product
  const addProduct = (product) => {
    setProducts((prevProducts) => [...prevProducts, product]);
  };

  // Update product status
  const updateProduct = (id) => {
    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.id === id
          ? { ...product, status: "Reviewed" }
          : product
      )
    );
  };

  return (
    <Routes>
      {/* Signup Page */}
      <Route path="/" element={<Signup />} />

      {/* Main Application */}
      <Route
        path="/*"
        element={
          <>
            <Navbar />

            <div className="layout">
              <Sidebar />

              <div className="main-content">
                <Routes>

                  {/* Dashboard */}
                  <Route
                    path="dashboard"
                    element={<Dashboard products={products} />}
                  />

                  {/* Add Product */}
                  <Route
                    path="add-product"
                    element={
                      <AddProduct addProduct={addProduct} />
                    }
                  />

                  {/* Product History */}
                  <Route
                    path="product-history"
                    element={
                      <ProductHistory products={products} />
                    }
                  />

                  {/* Verify Product */}
                  <Route
                    path="verify-product"
                    element={
                      <VerifyProduct
                        products={products}
                        updateProduct={updateProduct}
                      />
                    }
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
