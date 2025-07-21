import React from 'react';

const CartItem = ({ item, onUpdateQuantity, onRemoveFromCart }) => {
  return (
    <div className="cart-item-card">
      <div className="cart-item-header">
        <div className="item-info">
          <h4 className="item-name">{item.productName}</h4>
          <p className="item-price">${item.unitPrice.toFixed(2)} each</p>
        </div>
        <button 
          onClick={() => onRemoveFromCart(item.productId)}
          className="remove-item-btn"
          title="Remove item"
        >
          ×
        </button>
      </div>
      
      <div className="cart-item-body">
        <div className="quantity-section">
          <label className="quantity-label">Quantity:</label>
          <div className="quantity-controls">
            <button 
              onClick={() => onUpdateQuantity(item.productId, item.quantity - 1)}
              className="quantity-btn decrease"
              disabled={item.quantity <= 1}
            >
              −
            </button>
            <span className="quantity-display">{item.quantity}</span>
            <button 
              onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)}
              className="quantity-btn increase"
            >
              +
            </button>
          </div>
        </div>
        
        <div className="item-total-section">
          <span className="total-label">Total:</span>
          <span className="item-total-price">${item.totalPrice.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default CartItem;