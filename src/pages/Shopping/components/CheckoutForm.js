import React from 'react';

const CheckoutForm = ({
  customerName,
  loading,
  cartLength,
  onCustomerNameChange,
  onCheckout
}) => {
  return (
    <div className="checkout-section">
      <div className="customer-info">
        <label>Customer Name:</label>
        <input
          type="text"
          value={customerName}
          onChange={(e) => onCustomerNameChange(e.target.value)}
          placeholder="Enter customer name"
          required
        />
      </div>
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