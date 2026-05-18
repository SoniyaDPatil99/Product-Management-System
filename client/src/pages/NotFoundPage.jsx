// src/pages/NotFoundPage.jsx
// 404 page for unknown routes

import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h3>404 - Page Not Found</h3>
          <p>The page you are looking for doesn't exist or has been moved.</p>
          <Link to="/" className="btn btn-primary">
            🏠 Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
