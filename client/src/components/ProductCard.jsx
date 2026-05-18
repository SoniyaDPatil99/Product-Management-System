// src/components/ProductCard.jsx
// Individual product card component used on the Home page

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { deleteProduct } from '../utils/api';
import ConfirmModal from './ConfirmModal';

// Helper: determine stock badge class
const getStockClass = (stock) => {
  if (stock === 0) return 'stock-out';
  if (stock <= 5) return 'stock-low';
  return 'stock-in';
};

const getStockLabel = (stock) => {
  if (stock === 0) return 'Out of Stock';
  if (stock <= 5) return `Low Stock: ${stock}`;
  return `In Stock: ${stock}`;
};

// Category emoji icons
const CATEGORY_ICONS = {
  Electronics: '💻',
  Clothing: '👕',
  Food: '🍕',
  Books: '📚',
  Sports: '⚽',
  Home: '🏠',
  Beauty: '💄',
  Toys: '🧸',
  Other: '📦',
};

const ProductCard = ({ product, onDelete }) => {
  const [showModal, setShowModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();

  // Handle delete confirmation
  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteProduct(product._id);
      setShowModal(false);
      // Notify parent to refresh the list
      onDelete(product._id);
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete product. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <div className="product-card">
        {/* Product Image Wrapper */}
        <div className="product-card-image-wrapper">
          {product.imageUrl ? (
            <img
              className="product-card-image"
              src={product.imageUrl}
              alt={product.name}
              onError={(e) => { e.target.parentElement.innerHTML = `<div class="product-card-image-placeholder">${CATEGORY_ICONS[product.category] || '📦'}</div>`; }}
            />
          ) : (
            <div className="product-card-image-placeholder">
              {CATEGORY_ICONS[product.category] || '📦'}
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="product-card-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span className="product-card-category">{product.category}</span>
            <span className="product-card-price">₹{product.price.toLocaleString()}</span>
          </div>
          <h3 className="product-card-name">{product.name}</h3>
          <p className="product-card-desc">{product.description}</p>
        </div>

        {/* Card Action Buttons */}
        <div className="product-card-actions">
          <Link to={`/product/${product._id}`} className="btn btn-secondary btn-sm" title="View Details">
            View
          </Link>
          <Link to={`/edit-product/${product._id}`} className="btn btn-outline btn-sm" title="Edit Product">
            Edit
          </Link>
          <button
            className="btn btn-danger btn-sm"
            onClick={() => setShowModal(true)}
            disabled={deleting}
            title="Delete Product"
          >
            {deleting ? '...' : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            )}
          </button>
        </div>

      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showModal}
        onConfirm={handleDelete}
        onCancel={() => setShowModal(false)}
        productName={product.name}
      />
    </>
  );
};

export default ProductCard;
