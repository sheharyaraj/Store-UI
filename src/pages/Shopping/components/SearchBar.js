import React from 'react';

const SearchBar = ({ searchTerm, onSearchChange, onLoadProducts }) => {
  return (
    <div className="products-section">
      <h3>Products</h3>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search products by name, description, or SKU..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <button
          onClick={onLoadProducts}
          className="load-btn"
        >
          Load
        </button>
      </div>
    </div>
  );
};

export default SearchBar;