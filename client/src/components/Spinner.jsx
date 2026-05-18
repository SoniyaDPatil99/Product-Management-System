// src/components/Spinner.jsx
// Reusable loading spinner component

import React from 'react';

const Spinner = ({ message = 'Loading...' }) => {
  return (
    <div className="spinner-wrapper">
      <div className="spinner"></div>
      <p>{message}</p>
    </div>
  );
};

export default Spinner;
