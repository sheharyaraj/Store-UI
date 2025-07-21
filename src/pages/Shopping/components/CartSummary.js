import React from 'react';
import DiscountCalculator from './DiscountCalculator';
import CheckoutForm from './CheckoutForm';

const CartSummary = ({
  cart,
  customerName,
  discountPercentage,
  discountAmount,
  loading,
  onUpdateQuantity,
  onRemoveFromCart,
  onCustomerNameChange,
  onDiscountPercentageChange,
  onDiscountAmountChange,
  onCheckout,
  getSubtotal,
  getFinalTotal
}) => {
  return (
    <div className="cart-section">
      <h3>Order Summary</h3>
      {cart.length === 0 ? (
        <p>No items added yet.</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.productId} className="cart-item">
                <div className="item-details">
                  <h4>{item.productName}</h4>
                  <p>${item.unitPrice.toFixed(2)} each</p>
                </div>
                <div className="quantity-controls">
                  <button onClick={() => onUpdateQuantity(item.productId, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)}>+</button>
                </div>
                <div className="item-total">
                  ${item.totalPrice.toFixed(2)}
                </div>
                <button 
                  onClick={() => onRemoveFromCart(item.productId)}
                  className="remove-btn"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="order-calculations">
            <div className="subtotal-row">
              <span>Subtotal:</span>
              <span>${getSubtotal().toFixed(2)}</span>
            </div>
            
            <DiscountCalculator
              discountPercentage={discountPercentage}
              discountAmount={discountAmount}
              onDiscountPercentageChange={onDiscountPercentageChange}
              onDiscountAmountChange={onDiscountAmountChange}
            />

            <div className="total-row">
              <h3>Total: ${getFinalTotal().toFixed(2)}</h3>
            </div>

            <CheckoutForm
              customerName={customerName}
              loading={loading}
              cartLength={cart.length}
              onCustomerNameChange={onCustomerNameChange}
              onCheckout={onCheckout}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default CartSummary;