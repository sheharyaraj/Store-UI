import React from 'react';

const CheckoutForm = ({
  customerName,
  loading,
  cartLength,
  onCustomerNameChange,
  onCheckout
}) => {
  return (
    <div className="checkout-section checkout-horizontal">
      <label htmlFor="customer-name-input" className="customer-label">Customer Name:</label>
      <input
        id="customer-name-input"
        type="text"
        value={customerName}
        onChange={(e) => onCustomerNameChange(e.target.value)}
        placeholder="Enter customer name"
        required
        className="customer-input"
      />
      <button
        onClick={onCheckout}
        disabled={loading || cartLength === 0}
        className="checkout-btn"
      >
        {loading ? 'Processing...' : 'Complete Sale'}
      </button>
    </div>
  );
};

export default CheckoutForm;