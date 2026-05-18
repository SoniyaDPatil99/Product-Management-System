// src/App.js
// Root component with React Router setup

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import global styles
import './styles/global.css';

// Import layout components
import Navbar from './components/Navbar';

// Import page components
import HomePage           from './pages/HomePage';
import AddProductPage     from './pages/AddProductPage';
import ProductDetailPage  from './pages/ProductDetailPage';
import EditProductPage    from './pages/EditProductPage';
import NotFoundPage       from './pages/NotFoundPage';

function App() {
  return (
    <Router>
      {/* Persistent navbar across all pages */}
      <Navbar />

      {/* Page routes */}
      <Routes>
        {/* Home: list all products */}
        <Route path="/"                      element={<HomePage />} />

        {/* Add new product */}
        <Route path="/add-product"           element={<AddProductPage />} />

        {/* View single product details */}
        <Route path="/product/:id"           element={<ProductDetailPage />} />

        {/* Edit existing product */}
        <Route path="/edit-product/:id"      element={<EditProductPage />} />

        {/* 404 catch-all */}
        <Route path="*"                      element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}

export default App;
