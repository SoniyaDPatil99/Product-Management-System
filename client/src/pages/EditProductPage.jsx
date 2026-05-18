// src/pages/EditProductPage.jsx
// Page for editing an existing product

import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { fetchProductById, updateProduct } from '../utils/api';
import ProductForm from '../components/ProductForm';
import Spinner from '../components/Spinner';

const EditProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading]   = useState(true);
  const [saving, setSaving]     = useState(false);
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState('');

  // Fetch existing product data on mount
  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const data = await fetchProductById(id);
        setProduct(data.data);
      } catch (err) {
        setError(err.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  // Handle form submission — send updated data to backend
  const handleSubmit = async (formData) => {
    try {
      setSaving(true);
      setError('');
      setSuccess('');

      const result = await updateProduct(id, formData);

      setSuccess(`✅ "${result.data.name}" updated successfully!`);

      // Redirect to product detail page after short delay
      setTimeout(() => {
        navigate(`/product/${id}`);
      }, 1500);

    } catch (err) {
      setError(err.message || 'Failed to update product. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="page-wrapper"><Spinner message="Loading product..." /></div>;

  if (error && !product) return (
    <div className="page-wrapper">
      <div className="container">
        <div className="alert alert-error">⚠️ {error}</div>
        <Link to="/" className="btn btn-secondary">← Back to Home</Link>
      </div>
    </div>
  );

  return (
    <div className="page-wrapper">
      <div className="container">

        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/">🏠 Home</Link>
          <span className="sep">›</span>
          <Link to={`/product/${id}`}>{product?.name}</Link>
          <span className="sep">›</span>
          <span>Edit</span>
        </div>

        {/* Form Card */}
        <div className="form-card">
          <h1 className="form-title">✏️ Edit Product</h1>
          <p className="form-subtitle">
            Update the details for <strong>{product?.name}</strong>.
          </p>

          {/* Success/Error Alerts */}
          {success && <div className="alert alert-success">{success}</div>}
          {error   && <div className="alert alert-error">⚠️ {error}</div>}

          {/* Pre-populate form with existing product data */}
          {product && (
            <ProductForm
              initialData={product}
              onSubmit={handleSubmit}
              loading={saving}
              submitLabel="Update Product"
            />
          )}

          {/* Navigation Links */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '16px', justifyContent: 'center' }}>
            <Link to={`/product/${id}`} className="btn btn-secondary">
              ← Back to Details
            </Link>
            <Link to="/" className="btn btn-secondary">
              🏠 Home
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
};

export default EditProductPage;
