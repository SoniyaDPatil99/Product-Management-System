// src/utils/api.js
// Centralized API utility for all backend requests

// Base API URL — uses the proxy defined in package.json for development
const BASE_URL = '/api/products';

// ============================================================
// GET all products (with optional query params)
// ============================================================
export const fetchProducts = async (params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  const url = queryString ? `${BASE_URL}?${queryString}` : BASE_URL;

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch products');
  }
  return data;
};

// ============================================================
// GET single product by ID
// ============================================================
export const fetchProductById = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch product');
  }
  return data;
};

// ============================================================
// POST — create a new product
// ============================================================
export const createProduct = async (productData) => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to create product');
  }
  return data;
};

// ============================================================
// PUT — update an existing product by ID
// ============================================================
export const updateProduct = async (id, productData) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to update product');
  }
  return data;
};

// ============================================================
// DELETE — delete a product by ID
// ============================================================
export const deleteProduct = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to delete product');
  }
  return data;
};
