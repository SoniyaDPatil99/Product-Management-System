// src/pages/ProductDetailPage.jsx
// Page showing full details of a single product

import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { fetchProductById, deleteProduct } from '../utils/api';
import Spinner from '../components/Spinner';
import ConfirmModal from '../components/ConfirmModal';

// Star rating display helper
const StarRating = ({ rating }) => {
  const stars = [];
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5;
  for (let i = 0; i < 5; i++) {
    if (i < full)              stars.push('★');
    else if (i === full && half) stars.push('☆');
    else                       stars.push('☆');
  }
  return (
    <span style={{ color: '#f59e0b', fontSize: '1.2rem', letterSpacing: '2px' }}>
      {stars.join('')} <span style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginLeft: '4px' }}>({rating})</span>
    </span>
  );
};

// Category emoji icons
const CATEGORY_ICONS = {
  Electronics: '💻', Clothing: '👕', Food: '🍕', Books: '📚',
  Sports: '⚽', Home: '🏠', Beauty: '💄', Toys: '🧸', Other: '📦',
};

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct]   = useState(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const [showModal, setShowModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Fetch product on mount
  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const data = await fetchProductById(id);
        setProduct(data.data);
      } catch (err) {
        setError(err.message || 'Product not found');
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  // Handle delete
  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteProduct(id);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Failed to delete product');
      setDeleting(false);
    }
  };

  const getStockBadge = (stock) => {
    if (stock === 0) return <span className="product-card-stock stock-out">Out of Stock</span>;
    if (stock <= 5)  return <span className="product-card-stock stock-low">Limited Stock: {stock}</span>;
    return               <span className="product-card-stock stock-in">Available: {stock}</span>;
  };

  if (loading) return <div className="page-wrapper"><Spinner message="Loading product information..." /></div>;

  if (error) return (
    <div className="page-wrapper">
      <div className="container">
        <div className="alert alert-error">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
          {error}
        </div>
        <Link to="/" className="btn btn-secondary">← Back to Dashboard</Link>
      </div>
    </div>
  );

  if (!product) return null;

  return (
    <div className="page-wrapper">
      <div className="container">

        {/* Breadcrumb */}
        <div className="breadcrumb" style={{ marginBottom: '32px' }}>
          <Link to="/">Inventory</Link>
          <span className="sep">/</span>
          <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>{product.name}</span>
        </div>

        {/* Detail Card */}
        <div className="detail-card">
          <div className="detail-grid">

            {/* Left: Image Section */}
            <div className="detail-image-section" style={{ minHeight: '400px', background: 'linear-gradient(135deg, var(--bg) 0%, var(--border) 100%)' }}>
              {product.imageUrl ? (
                <img className="detail-image" src={product.imageUrl} alt={product.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  onError={(e) => { e.target.parentElement.innerHTML = `<div class="detail-image-placeholder" style="font-size: 8rem; display: flex; align-items: center; justify-content: center; height: 100%; width: 100%;">${CATEGORY_ICONS[product.category] || '📦'}</div>`; }} />
              ) : (
                <div className="detail-image-placeholder" style={{ fontSize: '8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', width: '100%' }}>
                  {CATEGORY_ICONS[product.category] || '📦'}
                </div>
              )}
            </div>

            {/* Right: Info Section */}
            <div className="detail-info-section">
              <span className="product-card-category" style={{ marginBottom: '20px' }}>{product.category}</span>

              <h1 className="detail-name">{product.name}</h1>
              <p className="detail-description">{product.description}</p>

              {/* Specs Grid */}
              <div className="detail-specs">
                <div className="spec-item">
                  <div className="spec-label">Listing Price</div>
                  <div className="spec-value price">₹{product.price.toLocaleString()}</div>
                </div>
                {product.rating > 0 && (
                  <div className="spec-item">
                    <div className="spec-label">User Rating</div>
                    <div className="spec-value"><StarRating rating={product.rating} /></div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="detail-actions" style={{ marginTop: '48px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                <Link to={`/edit-product/${product._id}`} className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4L18.5 2.5z"></path></svg>
                  Edit Product
                </Link>
                {product.rating > 0 && (
                  <div className="detail-rating-display" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase', marginBottom: '4px' }}>Product Rating</span>
                    <StarRating rating={product.rating} />
                  </div>
                )}
                <button className="btn btn-secondary" onClick={() => setShowModal(true)} disabled={deleting} style={{ padding: '12px', minWidth: 'auto' }} title="Delete Record">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                </button>
              </div>
            </div>

          </div>

          {/* Footer Meta */}
          <div className="detail-meta" style={{ padding: '24px 60px', background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
             <div style={{ display: 'flex', gap: '32px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  Created: {new Date(product.createdAt).toLocaleDateString()}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                  Modified: {new Date(product.updatedAt).toLocaleDateString()}
                </span>
             </div>
          </div>
        </div>

        <div style={{ marginTop: '32px' }}>
           <Link to="/" className="btn btn-secondary btn-sm">
             ← Back to Dashboard
           </Link>
        </div>

      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showModal}
        onConfirm={handleDelete}
        onCancel={() => setShowModal(false)}
        productName={product.name}
      />
    </div>
  );
};

export default ProductDetailPage;
