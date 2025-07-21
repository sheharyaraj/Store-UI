import React from 'react';

const DiscountCalculator = ({
  discountPercentage,
  discountAmount,
  onDiscountPercentageChange,
  onDiscountAmountChange
}) => {
  return (
    <div className="discount-section">
      <h4>Discount</h4>
      <div className="discount-inputs">
        <div className="discount-field">
          <label>Percentage (%):</label>
          <input
            type="number"
            step="0.01"
            min="0"
            max="100"
            value={discountPercentage || ''}
            onChange={(e) => onDiscountPercentageChange(e.target.value)}
            className="discount-input"
            placeholder="0.00"
          />
        </div>
        <div className="discount-field">
          <label>Amount ($):</label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={discountAmount || ''}
            onChange={(e) => onDiscountAmountChange(e.target.value)}
            className="discount-input"
            placeholder="0.00"
          />
        </div>
      </div>
    </div>
  );
};

export default DiscountCalculator;