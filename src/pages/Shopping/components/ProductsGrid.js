import React from 'react';
import CartItem from './CartItem';

const ProductsGrid = ({ cart, onUpdateQuantity, onRemoveFromCart, onUpdateRetailPrice }) => {
  if (cart.length === 0) return null;
  return (
    <div className="products-grid-section">
      <h4>Selected Items</h4>
      <div className="products-grid">
        {cart.map(item => (
          <CartItem
            key={item.productId}
            item={item}
            onUpdateQuantity={onUpdateQuantity}
            onRemoveFromCart={onRemoveFromCart}
            onUpdateRetailPrice={onUpdateRetailPrice}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductsGrid;