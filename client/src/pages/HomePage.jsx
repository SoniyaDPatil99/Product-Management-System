// src/pages/HomePage.jsx
// Home page: displays all products with search, filter, and stats

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../utils/api';
import ProductCard from '../components/ProductCard';
import Spinner from '../components/Spinner';

// Dynamic categories will be derived from product data

const HomePage = () => {
  const [products, setProducts]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState('');
  const [search, setSearch]         = useState('');
  const [category, setCategory]     = useState('All');
  const [sort, setSort]             = useState('');
  const [searchInput, setSearchInput] = useState('');

  // Fetch products from backend
  const loadProducts = async (params = {}) => {
    try {
      setLoading(true);
      setError('');
      const data = await fetchProducts(params);
      setProducts(data.data);
    } catch (err) {
      setError(err.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    loadProducts();
  }, []);

  // Reload when filters change
  useEffect(() => {
    const params = {};
    if (search)   params.search   = search;
    if (category && category !== 'All') params.category = category;
    if (sort)     params.sort     = sort;
    loadProducts(params);
  }, [search, category, sort]);

  // Debounced search: only search after user stops typing
  useEffect(() => {
    const timer = setTimeout(() => setSearch(searchInput), 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Remove deleted product from local state
  const handleDelete = (deletedId) => {
    setProducts((prev) => prev.filter((p) => p._id !== deletedId));
  };

  // Compute stats from current products
  const totalPrice = products.reduce((sum, p) => sum + Number(p.price), 0);
  const uniqueCategories = [...new Set(products.map(p => p.category))];
  const totalCategories = uniqueCategories.length;

  return (
    <div className="page-wrapper">
      <div className="container">

        {/* Page Header */}
        <div className="page-header">
          <div className="page-header-left">
            <p>Welcome back,</p>
            <h1>Inventory Overview</h1>
          </div>
        </div>

        {/* Stats Cards */}
        {!loading && products.length > 0 && (
          <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            <div className="stat-card">
              <div className="stat-icon blue">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>
              </div>
              <div className="stat-info">
                <div className="value">{products.length}</div>
                <div className="label">Items Tracking</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon green">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              </div>
              <div className="stat-info">
                <div className="value">₹{Number(totalPrice).toLocaleString()}</div>
                <div className="label">Total Price</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon yellow">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
              </div>
              <div className="stat-info">
                <div className="value">{totalCategories}</div>
                <div className="label">Total Categories</div>
              </div>
            </div>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="alert alert-error">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
            {error}
          </div>
        )}

        {/* Search & Filter Bar */}
        <div className="filter-bar">
          <div className="search-box">
            <span className="search-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </span>
            <input
              type="text"
              placeholder="Search products by name or category..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <select
              className="filter-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              {uniqueCategories.sort().map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <select
              className="filter-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="">Newest Added</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="name_asc">Name: A to Z</option>
              <option value="name_desc">Name: Z to A</option>
            </select>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <Spinner message="Synchronizing inventory..." />
        ) : products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
            </div>
            <h3>No products found</h3>
            <p>
              {search || category !== 'All'
                ? 'Try adjusting your filters or search terms to find what you are looking for.'
                : 'Your inventory is currently empty. Start by adding your first product.'}
            </p>
            <Link to="/add-product" className="btn btn-primary">
              + Add First Product
            </Link>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
               <h2 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Product Catalog</h2>
               <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Showing <strong>{products.length}</strong> product{products.length !== 1 ? 's' : ''}
              </p>
            </div>
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default HomePage;
