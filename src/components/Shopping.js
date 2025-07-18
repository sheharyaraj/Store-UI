import React, { useState, useEffect } from 'react';
import { productService, salesService } from '../services/apiService';

const Shopping = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [searchTerm, products]);

  const loadProducts = async () => {
    try {
      const response = await productService.getAll();
      setProducts(response.data.filter(product => product.inventory > 0));
      setFilteredProducts(response.data.filter(product => product.inventory > 0));
    } catch (error) {
      console.error('Error loading products:', error);
      setMessage('Error loading products: ' + error.message);
    }
  };

  const filterProducts = () => {
    if (!searchTerm) {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.sku?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  };

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.productId === product.id);
    if (existingItem) {
      if (existingItem.quantity < product.inventory) {
        setCart(cart.map(item =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ));
      } else {
        setMessage('Cannot add more items. Insufficient inventory.');
      }
    } else {
      setCart([...cart, {
        productId: product.id,
        productName: product.name,
        unitPrice: product.retailPrice,
        quantity: 1,
        totalPrice: product.retailPrice
      }]);
    }
  };

  const addToCartWithQuantity = (product) => {
    const quantityInput = document.getElementById(`qty-${product.id}`);
    const quantity = parseInt(quantityInput.value) || 1;
    
    if (quantity > product.inventory) {
      setMessage('Cannot add more items than available inventory.');
      return;
    }
    
    const existingItem = cart.find(item => item.productId === product.id);
    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;
      if (newQuantity <= product.inventory) {
        updateCartQuantity(product.id, newQuantity);
      } else {
        setMessage('Cannot add more items. Insufficient inventory.');
      }
    } else {
      setCart([...cart, {
        productId: product.id,
        productName: product.name,
        unitPrice: product.retailPrice,
        quantity: quantity,
        totalPrice: product.retailPrice * quantity
      }]);
    }
    
    // Reset quantity input
    quantityInput.value = 1;
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.productId !== productId));
  };

  const updateCartQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
      return;
    }

    const product = products.find(p => p.id === productId);
    if (newQuantity > product.inventory) {
      setMessage('Cannot exceed available inventory.');
      return;
    }

    setCart(cart.map(item =>
      item.productId === productId
        ? { ...item, quantity: newQuantity, totalPrice: item.unitPrice * newQuantity }
        : item
    ));
  };

  const getTotalAmount = () => {
    return cart.reduce((total, item) => total + item.totalPrice, 0);
  };

  const generateSaleNumber = () => {
    return 'SALE-' + Date.now();
  };

  const handleCheckout = async () => {
    if (cart.length === 0) {
      setMessage('Cart is empty. Please add items to cart.');
      return;
    }

    if (!customerName.trim()) {
      setMessage('Please enter customer name.');
      return;
    }

    setLoading(true);
    try {
      const saleData = {
        saleNumber: generateSaleNumber(),
        totalAmount: getTotalAmount(),
        saleDate: new Date().toISOString(),
        customerName: customerName.trim(),
        saleDetails: cart.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          totalPrice: item.totalPrice
        }))
      };

      await salesService.create(saleData);
      setMessage(`Sale completed successfully! Sale Number: ${saleData.saleNumber}`);
      setCart([]);
      setCustomerName('');
      loadProducts(); // Refresh products to update inventory
    } catch (error) {
      setMessage('Error completing sale: ' + (error.response?.data || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="shopping">
      <h2>Shopping</h2>
      
      {message && (
        <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <div className="shopping-container">
        {/* Product Search and Display */}
        <div className="products-section">
          <h3>Products</h3>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search products by name, description, or SKU..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="products-table">
            <div className="table-header">
              <div className="col-name">Product</div>
              <div className="col-sku">SKU</div>
              <div className="col-price">Price</div>
              <div className="col-inventory">Available</div>
              <div className="col-quantity">Quantity</div>
              <div className="col-actions">Actions</div>
            </div>
            
            {filteredProducts.length === 0 ? (
              <div className="no-products">No products found.</div>
            ) : (
              filteredProducts.map(product => (
                <div key={product.id} className="product-row">
                  <div className="col-name">
                    <div className="product-info">
                      <h4>{product.name}</h4>
                      <p className="product-description">{product.description}</p>
                      <span className="category">{product.categoryName || 'N/A'}</span>
                    </div>
                  </div>
                  <div className="col-sku">{product.sku || 'N/A'}</div>
                  <div className="col-price">${product.retailPrice.toFixed(2)}</div>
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
                    <button
                      onClick={() => addToCartWithQuantity(product)}
                      disabled={product.inventory === 0}
                      className="cart-icon-btn"
                      title="Add to Cart"
                    >
                      🛒 {product.inventory === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Shopping Cart */}
        <div className="cart-section">
          <h3>Shopping Cart</h3>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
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
                      <button onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}>+</button>
                    </div>
                    <div className="item-total">
                      ${item.totalPrice.toFixed(2)}
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.productId)}
                      className="remove-btn"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className="cart-total">
                <h3>Total: ${getTotalAmount().toFixed(2)}</h3>
              </div>

              <div className="checkout-section">
                <div className="customer-info">
                  <label>Customer Name:</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter customer name"
                    required
                  />
                </div>
                <button 
                  onClick={handleCheckout}
                  disabled={loading || cart.length === 0}
                  className="checkout-btn"
                >
                  {loading ? 'Processing...' : 'Complete Sale'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shopping;