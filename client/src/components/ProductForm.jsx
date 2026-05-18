// src/components/ProductForm.jsx
// Shared form component used by both AddProduct and EditProduct pages

import React, { useState } from 'react';

// Available product categories (must match backend enum)
const CATEGORIES = ['Electronics', 'Clothing', 'Food', 'Books', 'Sports', 'Home', 'Beauty', 'Toys', 'Other'];

const INITIAL_ERRORS = {
  name: '', description: '', price: '', category: '', stock: '',
};

const ProductForm = ({ initialData = {}, onSubmit, loading, submitLabel = 'Save Product' }) => {
  // Form state initialized with initialData (used for editing)
  const [formData, setFormData] = useState({
    name:        initialData.name        || '',
    description: initialData.description || '',
    price:       initialData.price       || '',
    category:    initialData.category    || '',
    stock:       initialData.stock       || '',
    imageUrl:    initialData.imageUrl    || '',
    rating:      initialData.rating      || '',
  });

  const [errors, setErrors] = useState(INITIAL_ERRORS);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear the error for this field on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Validate form fields before submission
  const validate = () => {
    const newErrors = { ...INITIAL_ERRORS };
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
      isValid = false;
    } else if (formData.name.length > 100) {
      newErrors.name = 'Name cannot exceed 100 characters';
      isValid = false;
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
      isValid = false;
    }

    if (!formData.price) {
      newErrors.price = 'Price is required';
      isValid = false;
    } else if (Number(formData.price) < 0) {
      newErrors.price = 'Price cannot be negative';
      isValid = false;
    }

    if (!formData.category) {
      newErrors.category = 'Please select a category';
      isValid = false;
    }

    if (formData.stock === '') {
      newErrors.stock = 'Stock quantity is required';
      isValid = false;
    } else if (Number(formData.stock) < 0) {
      newErrors.stock = 'Stock cannot be negative';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Convert numeric strings to numbers
    onSubmit({
      ...formData,
      price:  Number(formData.price),
      stock:  Number(formData.stock),
      rating: formData.rating ? Number(formData.rating) : 0,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>

      {/* Row 1: Name + Category */}
      <div className="form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="name">
            Product Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className={`form-control ${errors.name ? 'error' : ''}`}
            placeholder="e.g. Wireless Headphones"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <span className="form-error">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
            {errors.name}
          </span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="category">
            Category
          </label>
          <select
            id="category"
            name="category"
            className={`form-control ${errors.category ? 'error' : ''}`}
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Select Category</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {errors.category && <span className="form-error">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
            {errors.category}
          </span>}
        </div>
      </div>

      {/* Description */}
      <div className="form-group">
        <label className="form-label" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          className={`form-control ${errors.description ? 'error' : ''}`}
          placeholder="What makes this product special?"
          rows={4}
          value={formData.description}
          onChange={handleChange}
        />
        {errors.description && <span className="form-error">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
          {errors.description}
        </span>}
      </div>

      {/* Row 2: Price + Stock */}
      <div className="form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="price">
            Unit Price (₹)
          </label>
          <input
            id="price"
            name="price"
            type="number"
            min="0"
            step="0.01"
            className={`form-control ${errors.price ? 'error' : ''}`}
            placeholder="0.00"
            value={formData.price}
            onChange={handleChange}
          />
          {errors.price && <span className="form-error">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
            {errors.price}
          </span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="stock">
            Inventory Level
          </label>
          <input
            id="stock"
            name="stock"
            type="number"
            min="0"
            className={`form-control ${errors.stock ? 'error' : ''}`}
            placeholder="0"
            value={formData.stock}
            onChange={handleChange}
          />
          {errors.stock && <span className="form-error">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
            {errors.stock}
          </span>}
        </div>
      </div>

      <div style={{ margin: '32px 0', borderTop: '1px solid var(--border)' }}></div>

      {/* Row 3: Image URL + Rating (optional) */}
      <div className="form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="imageUrl">
            Cover Image URL <small style={{ color: 'var(--text-light)', marginLeft: '4px' }}>(Optional)</small>
          </label>
          <input
            id="imageUrl"
            name="imageUrl"
            type="url"
            className="form-control"
            placeholder="https://example.com/image.jpg"
            value={formData.imageUrl}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="rating">
            Product Rating (0–5) <small style={{ color: 'var(--text-light)', marginLeft: '4px' }}>(Optional)</small>
          </label>
          <input
            id="rating"
            name="rating"
            type="number"
            min="0"
            max="5"
            step="0.1"
            className="form-control"
            placeholder="e.g. 4.5"
            value={formData.rating}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="form-actions">
        <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
          {loading ? 'Processing...' : submitLabel}
        </button>
      </div>

    </form>
  );
};

export default ProductForm;
