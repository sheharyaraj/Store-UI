import React, { useState, useEffect } from 'react';
import { productService, salesService } from '../../services/apiService';
import SearchBar from './components/SearchBar';
import ProductsGrid from './components/ProductsGrid';
import ProductsModal from './components/ProductsModal';
import CartSummary from './components/CartSummary';
import CheckoutForm from './components/CheckoutForm';
import './Shopping.css';

const Shopping = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showProductsPopup, setShowProductsPopup] = useState(false);
  const [editedPrices, setEditedPrices] = useState({});
  const [hasChanges, setHasChanges] = useState(false);
  const [discountPercentage, setDiscountPercentage] = useState('');
  const [discountAmount, setDiscountAmount] = useState('');
  const [adjustment, setAdjustment] = useState('');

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
        totalAmount: getFinalTotal(),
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
      setDiscountPercentage('');
      setDiscountAmount('');
      loadProducts(); // Refresh products to update inventory
    } catch (error) {
      setMessage('Error completing sale: ' + (error.response?.data || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleLoadProducts = () => {
    setShowProductsPopup(true);
    // Reset edited prices when opening popup
    setEditedPrices({});
    setHasChanges(false);
  };

  const closeProductsPopup = () => {
    setShowProductsPopup(false);
    setEditedPrices({});
    setHasChanges(false);
  };

  const handlePriceChange = (productId, priceType, value) => {
    const numericValue = parseFloat(value) || 0;
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    const originalValue = priceType === 'costPrice' ? product.costPrice : product.retailPrice;
    
    setEditedPrices(prev => {
      const newPrices = { ...prev };
      
      if (!newPrices[productId]) {
        newPrices[productId] = {};
      }
      
      if (numericValue === originalValue) {
        // Remove the change if it matches original value
        delete newPrices[productId][priceType];
        if (Object.keys(newPrices[productId]).length === 0) {
          delete newPrices[productId];
        }
      } else {
        newPrices[productId][priceType] = numericValue;
      }
      
      // Update hasChanges based on the new state
      setHasChanges(Object.keys(newPrices).length > 0);
      
      return newPrices;
    });
  };

  const getCurrentPrice = (product, priceType) => {
    if (editedPrices[product.id] && editedPrices[product.id][priceType] !== undefined) {
      return editedPrices[product.id][priceType];
    }
    return product[priceType];
  };

  const saveAllChanges = async () => {
    if (!hasChanges) return;
    
    setLoading(true);
    try {
      const updatePromises = Object.entries(editedPrices).map(async ([productId, changes]) => {
        const product = products.find(p => p.id === parseInt(productId));
        if (!product) return;
        
        const updateData = {
          id: product.id,
          name: product.name,
          description: product.description,
          costPrice: changes.costPrice !== undefined ? changes.costPrice : product.costPrice,
          retailPrice: changes.retailPrice !== undefined ? changes.retailPrice : product.retailPrice,
          inventory: product.inventory,
          sku: product.sku,
          lineItemId: product.lineItemId,
          categoryId: product.categoryId,
          isActive: product.isActive
        };
        
        return await productService.update(productId, updateData);
      });
      
      await Promise.all(updatePromises);
      
      setMessage('All prices updated successfully!');
      setEditedPrices({});
      setHasChanges(false);
      
      // Reload products to get updated data
      await loadProducts();
      
    } catch (error) {
      setMessage('Error updating prices: ' + (error.response?.data || error.message));
    } finally {
      setLoading(false);
    }
  };

  const saveProductChanges = async (productId) => {
    const changes = editedPrices[productId];
    if (!changes) return;
    
    setLoading(true);
    try {
      const product = products.find(p => p.id === productId);
      if (!product) return;
      
      const updateData = {
        id: product.id,
        name: product.name,
        description: product.description,
        costPrice: changes.costPrice !== undefined ? changes.costPrice : product.costPrice,
        retailPrice: changes.retailPrice !== undefined ? changes.retailPrice : product.retailPrice,
        inventory: product.inventory,
        sku: product.sku,
        lineItemId: product.lineItemId,
        categoryId: product.categoryId,
        isActive: product.isActive
      };
      
      await productService.update(productId, updateData);
      
      // Remove this product's changes from editedPrices
      setEditedPrices(prev => {
        const newPrices = { ...prev };
        delete newPrices[productId];
        setHasChanges(Object.keys(newPrices).length > 0);
        return newPrices;
      });
      
      setMessage(`Product "${product.name}" updated successfully!`);
      
      // Reload products to get updated data
      await loadProducts();
      
    } catch (error) {
      setMessage('Error updating product: ' + (error.response?.data || error.message));
    } finally {
      setLoading(false);
    }
  };

  const hasProductChanges = (productId) => {
    return editedPrices[productId] && Object.keys(editedPrices[productId]).length > 0;
  };

  const getSubtotal = () => {
    return cart.reduce((total, item) => total + item.totalPrice, 0);
  };

  const getFinalTotal = () => {
    const subtotal = getSubtotal();
    const discount = parseFloat(discountAmount) || 0;
    const adj = parseFloat(adjustment) || 0;
    return subtotal - discount + adj;
  };

  const handleDiscountPercentageChange = (value) => {
    const percentage = parseFloat(value) || 0;
    const subtotal = getSubtotal();
    const amount = (subtotal * percentage) / 100;
    
    setDiscountPercentage(percentage);
    setDiscountAmount(amount);
  };

  const handleDiscountAmountChange = (value) => {
    const amount = parseFloat(value) || 0;
    const subtotal = getSubtotal();
    const percentage = subtotal > 0 ? (amount / subtotal) * 100 : 0;
    
    setDiscountAmount(amount);
    setDiscountPercentage(percentage);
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
        {/* Left Column - Empty */}
        <div className="left-column">
        </div>
        
        {/* Middle Column - Search and Main Content */}
        <div className="middle-column">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            onLoadProducts={handleLoadProducts}
          />
          <ProductsGrid
            cart={cart}
            onUpdateQuantity={updateCartQuantity}
            onRemoveFromCart={removeFromCart}
          />
          <div className="checkout-form-bottom">
            <CheckoutForm
              customerName={customerName}
              loading={loading}
              cartLength={cart.length}
              onCustomerNameChange={setCustomerName}
              onCheckout={handleCheckout}
            />
          </div>
        </div>

        {/* Right Column - Cart */}
        <div className="right-column">
          <CartSummary
            customerName={customerName}
            discountPercentage={discountPercentage}
            discountAmount={discountAmount}
            adjustment={adjustment}
            loading={loading}
            onCustomerNameChange={setCustomerName}
            onDiscountPercentageChange={handleDiscountPercentageChange}
            onDiscountAmountChange={handleDiscountAmountChange}
            onAdjustmentChange={setAdjustment}
            onCheckout={handleCheckout}
            getSubtotal={getSubtotal}
            getFinalTotal={getFinalTotal}
          />
        </div>

        {/* Products Popup Modal */}
        <ProductsModal
          show={showProductsPopup}
          products={filteredProducts}
          editedPrices={editedPrices}
          hasChanges={hasChanges}
          loading={loading}
          onClose={closeProductsPopup}
          onSaveAll={saveAllChanges}
          onSaveProduct={saveProductChanges}
          onPriceChange={handlePriceChange}
          onAddToCart={addToCartWithQuantity}
          getCurrentPrice={getCurrentPrice}
          hasProductChanges={hasProductChanges}
        />
      </div>
    </div>
  );
};

export default Shopping;