// src/components/ConfirmModal.jsx
// Reusable confirmation modal for delete operations

import React from 'react';

const ConfirmModal = ({ isOpen, onConfirm, onCancel, productName }) => {
  // Don't render if not open
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onCancel}>
      {/* Stop click propagation so clicking inside modal doesn't close it */}
      <div className="modal" onClick={(e) => e.stopPropagation()}>

        {/* Warning Icon */}
        <div className="modal-icon">🗑️</div>

        <h3>Delete Product?</h3>
        <p>
          Are you sure you want to delete <strong>"{productName}"</strong>?
          This action cannot be undone.
        </p>

        {/* Action Buttons */}
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm}>
            Yes, Delete
          </button>
        </div>

      </div>
    </div>
  );
};

export default ConfirmModal;
