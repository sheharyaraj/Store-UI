import React from 'react';
import ProductsTable from './ProductsTable';

const ProductsModal = ({
  show,
  products,
  editedPrices,
  hasChanges,
  loading,
  onClose,
  onSaveAll,
  onSaveProduct,
  onPriceChange,
  onAddToCart,
  getCurrentPrice,
  hasProductChanges
}) => {
  if (!show) return null;

  return (
    <div className="products-popup">
      <div className="popup-content">
        <div className="popup-header">
          <h3>Products List</h3>
          <div className="header-actions">
            {hasChanges && (
              <button
                onClick={onSaveAll}
                disabled={loading}
                className="save-btn"
              >
                {loading ? 'Saving...' : 'Save All Changes'}
              </button>
            )}
            <button
              onClick={onClose}
              className="close-btn"
            >
              ×
            </button>
          </div>
        </div>
        
        <div className="popup-body">
          <ProductsTable
            products={products}
            editedPrices={editedPrices}
            loading={loading}
            onSaveProduct={onSaveProduct}
            onPriceChange={onPriceChange}
            onAddToCart={onAddToCart}
            getCurrentPrice={getCurrentPrice}
            hasProductChanges={hasProductChanges}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductsModal;