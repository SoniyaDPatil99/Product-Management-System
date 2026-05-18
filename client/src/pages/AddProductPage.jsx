// src/pages/AddProductPage.jsx
// Page for adding a new product

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createProduct } from '../utils/api';
import ProductForm from '../components/ProductForm';

const AddProductPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  // Handle form submission — send data to backend
  const handleSubmit = async (formData) => {
    try {
      setLoading(true);
      setError('');
      setSuccess('');

      const result = await createProduct(formData);

      setSuccess(`✅ "${result.data.name}" has been added successfully!`);

      // Redirect to home page after a short delay
      setTimeout(() => {
        navigate('/');
      }, 1500);

    } catch (err) {
      setError(err.message || 'Failed to create product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container">

        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/">🏠 Home</Link>
          <span className="sep">›</span>
          <span>Add Product</span>
        </div>

        {/* Form Card */}
        <div className="form-card">
          <h1 className="form-title">➕ Add New Product</h1>
          <p className="form-subtitle">Fill in the details below to add a new product to your inventory.</p>

          {/* Success Alert */}
          {success && (
            <div className="alert alert-success">{success}</div>
          )}

          {/* Error Alert */}
          {error && (
            <div className="alert alert-error">⚠️ {error}</div>
          )}

          {/* Product Form */}
          <ProductForm
            onSubmit={handleSubmit}
            loading={loading}
            submitLabel="Add Product"
          />

          {/* Back link */}
          <div style={{ marginTop: '16px', textAlign: 'center' }}>
            <Link to="/" className="btn btn-secondary">
              ← Back to Home
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AddProductPage;
