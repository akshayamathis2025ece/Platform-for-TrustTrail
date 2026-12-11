
const express = require("express");
const router = express.Router();

const Product = require("../models/product");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = authMiddleware.adminMiddleware;

// Add New Product
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const newProduct = new Product(req.body);

    await newProduct.save();

    res.status(201).json({
      message: "Product added successfully!",
      product: newProduct,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding product",
      error: error.message,
    });
  }
});

// Get All Products
router.get("/", authMiddleware, async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching products",
      error: error.message,
    });
  }
});

// Get Product by ID
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const product = await Product.findOne({
      id: req.params.id,
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching product",
      error: error.message,
    });
  }
});

// Update Product Status - Admin Only
router.patch(
  "/:id/review",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      const product = await Product.findOneAndUpdate(
        { id: req.params.id },
        { status: "Reviewed" },
        { returnDocument: "after" }
      );

      if (!product) {
        return res.status(404).json({
          message: "Product not found",
        });
      }

      res.status(200).json({
        message: "Product reviewed successfully!",
        product,
      });
    } catch (error) {
      res.status(500).json({
        message: "Error updating product",
        error: error.message,
      });
    }
  }
);

module.exports = router;
