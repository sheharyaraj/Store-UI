import React from 'react';
import CartItem from './CartItem';
import DiscountCalculator from './DiscountCalculator';
import CheckoutForm from './CheckoutForm';

const CartSummary = ({
  cart,
  customerName,
  discountPercentage,
  discountAmount,
  adjustment,
  loading,
  onUpdateQuantity,
  onRemoveFromCart,
  onCustomerNameChange,
  onDiscountPercentageChange,
  onDiscountAmountChange,
  onAdjustmentChange,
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
              <CartItem
                key={item.productId}
                item={item}
                onUpdateQuantity={onUpdateQuantity}
                onRemoveFromCart={onRemoveFromCart}
              />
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
              adjustment={adjustment}
              onDiscountPercentageChange={onDiscountPercentageChange}
              onDiscountAmountChange={onDiscountAmountChange}
              onAdjustmentChange={onAdjustmentChange}
            />

            <div className="adjustment-section card-like">
              <h4>Adjustment</h4>
              <div className="adjustment-field">
                <label>Amount ($):</label>
                <input
                  type="number"
                  step="0.01"
                  value={adjustment || ''}
                  onChange={(e) => onAdjustmentChange(e.target.value)}
                  className="discount-input"
                  placeholder="0.00"
                />
              </div>
              <div className="adjustment-hint">
                <span>Enter a positive or negative value to adjust the total after discount.</span>
              </div>
            </div>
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