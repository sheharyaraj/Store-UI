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
        {product.costPrice !== undefined
          ? `$${Number(product.costPrice).toFixed(2)}`
          : 'N/A'}
      </div>
      <div className="col-retail-price">
        {product.retailPrice !== undefined
          ? `$${Number(product.retailPrice).toFixed(2)}`
          : 'N/A'}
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
        </div>
      </div>
    </div>
  );
};

export default ProductRow;