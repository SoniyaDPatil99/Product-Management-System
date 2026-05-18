// index.js
// Main Express.js server entry point

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const errorHandler = require('./middleware/errorHandler');

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB database
connectDB();

// Initialize Express app
const app = express();

// ============================================================
// MIDDLEWARE
// ============================================================

// Enable CORS so React frontend can communicate with this server
app.use(cors({
  origin: 'http://localhost:3000', // React dev server
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type'],
}));

// Parse incoming JSON request bodies
app.use(express.json());

// Parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

// ============================================================
// ROUTES
// ============================================================

// Health check route - confirm server is running
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🚀 MERN Product Manager API is running!',
    endpoints: {
      products: '/api/products',
      singleProduct: '/api/products/:id',
    },
  });
});

// Product API routes
app.use('/api/products', productRoutes);

// Handle undefined routes (404)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// ============================================================
// ERROR HANDLING MIDDLEWARE (must be last)
// ============================================================
app.use(errorHandler);

// ============================================================
// START SERVER
// ============================================================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`\n🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
  console.log(`📡 API available at: http://localhost:${PORT}/api/products\n`);
});
