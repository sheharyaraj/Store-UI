import React, { useState, useEffect } from 'react';
import { inventoryService, productService } from '../../services/apiService';

const AddInventory = () => {
  const [products, setProducts] = useState([]);
  const [inventoryRecords, setInventoryRecords] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Inventory form state
  const [inventoryForm, setInventoryForm] = useState({
    productId: '',
    quantity: ''
  });

  useEffect(() => {
    loadProducts();
    loadInventoryRecords();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await productService.getAll();
      setProducts(response.data);
    } catch (error) {
      console.error('Error loading products:', error);
      setMessage('Error loading products: ' + error.message);
    }
  };

  const loadInventoryRecords = async () => {
    try {
      const response = await inventoryService.getAll();
      setInventoryRecords(response.data);
    } catch (error) {
      console.error('Error loading inventory records:', error);
    }
  };

  const handleInventorySubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await inventoryService.create({
        productId: parseInt(inventoryForm.productId),
        quantity: parseInt(inventoryForm.quantity)
      });
      setMessage('Inventory record created successfully!');
      setInventoryForm({ productId: '', quantity: '' });
      loadInventoryRecords();
    } catch (error) {
      setMessage('Error creating inventory record: ' + (error.response?.data || error.message));
    } finally {
      setLoading(false);
    }
  };

  const getTotalQuantityForProduct = (productId) => {
    return inventoryRecords
      .filter(record => record.productId === productId)
      .reduce((total, record) => total + record.quantity, 0);
  };

  return (
    <div className="add-inventory">
      <h2>Inventory Management</h2>
      
      {message && (
        <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <div className="inventory-sections">
        {/* Add Inventory Form */}
        <div className="add-inventory-form">
          <h3>Add Inventory Record</h3>
          <form onSubmit={handleInventorySubmit} className="form">
            <div className="form-group">
              <label>Product:</label>
              <select
                value={inventoryForm.productId}
                onChange={(e) => setInventoryForm({...inventoryForm, productId: e.target.value})}
                required
              >
                <option value="">Select Product</option>
                {products.map(product => (
                  <option key={product.id} value={product.id}>
                    {product.name} (SKU: {product.sku || 'N/A'}) - Current: {product.inventory}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Quantity to Add:</label>
              <input
                type="number"
                value={inventoryForm.quantity}
                onChange={(e) => setInventoryForm({...inventoryForm, quantity: e.target.value})}
                required
                min="1"
              />
            </div>
            <button type="submit" disabled={loading}>
              {loading ? 'Adding...' : 'Add Inventory'}
            </button>
          </form>
        </div>

        {/* Current Inventory Overview */}
        <div className="inventory-overview">
          <h3>Current Inventory Overview</h3>
          <div className="inventory-table">
            <table>
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>SKU</th>
                  <th>Current Stock</th>
                  <th>Cost Price</th>
                  <th>Retail Price</th>
                  <th>Total Inventory Records</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.sku || 'N/A'}</td>
                    <td className={product.inventory < 10 ? 'low-stock' : ''}>
                      {product.inventory}
                      {product.inventory < 10 && <span className="warning"> ⚠️ Low Stock</span>}
                    </td>
                    <td>${product.costPrice.toFixed(2)}</td>
                    <td>${product.retailPrice.toFixed(2)}</td>
                    <td>{getTotalQuantityForProduct(product.id)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Inventory Records */}
        <div className="recent-inventory">
          <h3>Recent Inventory Records</h3>
          <div className="inventory-records">
            {inventoryRecords.length === 0 ? (
              <p>No inventory records found.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Product</th>
                    <th>Quantity</th>
                    <th>Type</th>
                  </tr>
                </thead>
                <tbody>
                  {inventoryRecords
                    .sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate))
                    .slice(0, 10)
                    .map(record => (
                    <tr key={record.id}>
                      <td>{new Date(record.createdDate).toLocaleDateString()}</td>
                      <td>{record.productName}</td>
                      <td>{record.quantity}</td>
                      <td>{(record.salesid || record.saleId || record.SaleId) ? "sale" : ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddInventory;