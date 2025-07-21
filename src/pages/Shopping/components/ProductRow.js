import React from 'react';

const ProductRow = ({
  product,
  editedPrices,
  loading,
  onSaveProduct,
  onPriceChange,
  onAddToCart,
  getCurrentPrice,
  hasProductChanges
}) => {
  return (
    <div className="product-row">
      <div className="col-name">
        <div className="product-info">
          <h4>{product.name}</h4>
          <p className="product-description">{product.description}</p>
          <span className="category">{product.categoryName || 'N/A'}</span>
        </div>
      </div>
      <div className="col-sku">{product.sku || 'N/A'}</div>
      <div className="col-sale-price">
        <input
          type="number"
          step="0.01"
          min="0"
          value={getCurrentPrice(product, 'costPrice')}
          onChange={(e) => onPriceChange(product.id, 'costPrice', e.target.value)}
          className="price-input"
        />
      </div>
      <div className="col-retail-price">
        <input
          type="number"
          step="0.01"
          min="0"
          value={getCurrentPrice(product, 'retailPrice')}
          onChange={(e) => onPriceChange(product.id, 'retailPrice', e.target.value)}
          className="price-input"
        />
      </div>
      <div className="col-inventory">{product.inventory}</div>
      <div className="col-quantity">
        <input
          type="number"
          min="1"
          max={product.inventory}
          defaultValue="1"
          id={`qty-${product.id}`}
          className="quantity-input"
          disabled={product.inventory === 0}
        />
      </div>
      <div className="col-actions">
        <div className="action-buttons">
          <button
            onClick={() => onAddToCart(product)}
            disabled={product.inventory === 0}
            className="cart-icon-btn"
            title="Add to Cart"
          >
            {product.inventory === 0 ? 'Out of Stock' : 'Add'}
          </button>
          {hasProductChanges(product.id) && (
            <button
              onClick={() => onSaveProduct(product.id)}
              disabled={loading}
              className="save-product-btn"
              title="Save Changes for this Product"
            >
              {loading ? '...' : 'Save'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductRow;