import React from 'react';
import ProductRow from './ProductRow';

const ProductsTable = ({
  products,
  editedPrices,
  loading,
  onSaveProduct,
  onPriceChange,
  onAddToCart,
  getCurrentPrice,
  hasProductChanges
}) => {
  return (
    <div className="products-table">
      <div className="table-header">
        <div className="col-name">Product</div>
        <div className="col-sku">SKU</div>
        <div className="col-sale-price">Cost Price</div>
        <div className="col-retail-price">Retail Price</div>
        <div className="col-inventory">Available</div>
        <div className="col-quantity">Quantity</div>
        <div className="col-actions">Actions</div>
      </div>
      
      {products.length === 0 ? (
        <div className="no-products">No products found.</div>
      ) : (
        products.map(product => (
          <ProductRow
            key={product.id}
            product={product}
            editedPrices={editedPrices}
            loading={loading}
            onSaveProduct={onSaveProduct}
            onPriceChange={onPriceChange}
            onAddToCart={onAddToCart}
            getCurrentPrice={getCurrentPrice}
            hasProductChanges={hasProductChanges}
          />
        ))
      )}
    </div>
  );
};

export default ProductsTable;