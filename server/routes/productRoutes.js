// routes/productRoutes.js
// REST API routes for Product CRUD operations

const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// ============================================================
// @route   GET /api/products
// @desc    Get all products (with optional search & filter)
// @access  Public
// ============================================================
router.get('/', async (req, res, next) => {
  try {
    const { search, category, sort } = req.query;

    // Build query object
    let query = {};

    // Search by name or description
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Filter by category
    if (category && category !== 'All') {
      query.category = category;
    }

    // Build sort option
    let sortOption = { createdAt: -1 }; // Default: newest first
    if (sort === 'price_asc') sortOption = { price: 1 };
    if (sort === 'price_desc') sortOption = { price: -1 };
    if (sort === 'name_asc') sortOption = { name: 1 };
    if (sort === 'name_desc') sortOption = { name: -1 };

    const products = await Product.find(query).sort(sortOption);

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    next(error);
  }
});

// ============================================================
// @route   GET /api/products/:id
// @desc    Get single product by ID
// @access  Public
// ============================================================
router.get('/:id', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404);
      throw new Error(`Product not found with ID: ${req.params.id}`);
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
});

// ============================================================
// @route   POST /api/products
// @desc    Create a new product
// @access  Public
// ============================================================
router.post('/', async (req, res, next) => {
  try {
    const { name, description, price, category, stock, imageUrl, rating } = req.body;

    // Create new product in database
    const product = await Product.create({
      name,
      description,
      price,
      category,
      stock,
      imageUrl,
      rating,
    });

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product,
    });
  } catch (error) {
    next(error);
  }
});

// ============================================================
// @route   PUT /api/products/:id
// @desc    Update a product by ID
// @access  Public
// ============================================================
router.put('/:id', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404);
      throw new Error(`Product not found with ID: ${req.params.id}`);
    }

    // Update product with new data
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,           // Return updated document
        runValidators: true, // Run schema validators on update
      }
    );

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: updatedProduct,
    });
  } catch (error) {
    next(error);
  }
});

// ============================================================
// @route   DELETE /api/products/:id
// @desc    Delete a product by ID
// @access  Public
// ============================================================
router.delete('/:id', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404);
      throw new Error(`Product not found with ID: ${req.params.id}`);
    }

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
