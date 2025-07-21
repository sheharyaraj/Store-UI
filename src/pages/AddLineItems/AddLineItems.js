import React, { useState, useEffect } from 'react';
import { lineItemService, categoryService, productService } from '../../services/apiService';

const AddLineItems = () => {
  const [activeTab, setActiveTab] = useState('lineitem');
  const [lineItems, setLineItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [message, setMessage] = useState('');

  // Line Item form state
  const [lineItemForm, setLineItemForm] = useState({
    name: '',
    description: ''
  });

  // Category form state
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    description: '',
    lineItemId: ''
  });

  // Product form state
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    costPrice: '',
    retailPrice: '',
    inventory: '',
    sku: '',
    lineItemId: '',
    categoryId: ''
  });

  useEffect(() => {
    loadLineItems();
    loadCategories();
  }, []);

  const loadLineItems = async () => {
    try {
      const response = await lineItemService.getAll();
      setLineItems(response.data);
    } catch (error) {
      console.error('Error loading line items:', error);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await categoryService.getAll();
      setCategories(response.data);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const handleLineItemSubmit = async (e) => {
    e.preventDefault();
    try {
      await lineItemService.create(lineItemForm);
      setMessage('Line Item created successfully!');
      setLineItemForm({ name: '', description: '' });
      loadLineItems();
    } catch (error) {
      setMessage('Error creating line item: ' + error.response?.data || error.message);
    }
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    try {
      await categoryService.create({
        ...categoryForm,
        lineItemId: parseInt(categoryForm.lineItemId)
      });
      setMessage('Category created successfully!');
      setCategoryForm({ name: '', description: '', lineItemId: '' });
      loadCategories();
    } catch (error) {
      setMessage('Error creating category: ' + error.response?.data || error.message);
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      await productService.create({
        ...productForm,
        costPrice: parseFloat(productForm.costPrice),
        retailPrice: parseFloat(productForm.retailPrice),
        inventory: parseInt(productForm.inventory),
        lineItemId: parseInt(productForm.lineItemId),
        categoryId: productForm.categoryId ? parseInt(productForm.categoryId) : null
      });
      setMessage('Product created successfully!');
      setProductForm({
        name: '',
        description: '',
        costPrice: '',
        retailPrice: '',
        inventory: '',
        sku: '',
        lineItemId: '',
        categoryId: ''
      });
    } catch (error) {
      setMessage('Error creating product: ' + error.response?.data || error.message);
    }
  };

  return (
    <div className="add-lineitems">
      <h2>Add Store Items</h2>
      
      {message && (
        <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <div className="tabs">
        <button 
          className={activeTab === 'lineitem' ? 'active' : ''} 
          onClick={() => setActiveTab('lineitem')}
        >
          Add Line Item
        </button>
        <button 
          className={activeTab === 'category' ? 'active' : ''} 
          onClick={() => setActiveTab('category')}
        >
          Add Category
        </button>
        <button 
          className={activeTab === 'product' ? 'active' : ''} 
          onClick={() => setActiveTab('product')}
        >
          Add Product
        </button>
      </div>

      {activeTab === 'lineitem' && (
        <form onSubmit={handleLineItemSubmit} className="form">
          <h3>Add New Line Item</h3>
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              value={lineItemForm.name}
              onChange={(e) => setLineItemForm({...lineItemForm, name: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Description:</label>
            <textarea
              value={lineItemForm.description}
              onChange={(e) => setLineItemForm({...lineItemForm, description: e.target.value})}
            />
          </div>
          <button type="submit">Create Line Item</button>
        </form>
      )}

      {activeTab === 'category' && (
        <form onSubmit={handleCategorySubmit} className="form">
          <h3>Add New Category</h3>
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              value={categoryForm.name}
              onChange={(e) => setCategoryForm({...categoryForm, name: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Description:</label>
            <textarea
              value={categoryForm.description}
              onChange={(e) => setCategoryForm({...categoryForm, description: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Line Item:</label>
            <select
              value={categoryForm.lineItemId}
              onChange={(e) => setCategoryForm({...categoryForm, lineItemId: e.target.value})}
              required
            >
              <option value="">Select Line Item</option>
              {lineItems.map(item => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
          </div>
          <button type="submit">Create Category</button>
        </form>
      )}

      {activeTab === 'product' && (
        <form onSubmit={handleProductSubmit} className="form">
          <h3>Add New Product</h3>
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              value={productForm.name}
              onChange={(e) => setProductForm({...productForm, name: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Description:</label>
            <textarea
              value={productForm.description}
              onChange={(e) => setProductForm({...productForm, description: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Cost Price:</label>
            <input
              type="number"
              step="0.01"
              value={productForm.costPrice}
              onChange={(e) => setProductForm({...productForm, costPrice: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Retail Price:</label>
            <input
              type="number"
              step="0.01"
              value={productForm.retailPrice}
              onChange={(e) => setProductForm({...productForm, retailPrice: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Initial Inventory:</label>
            <input
              type="number"
              value={productForm.inventory}
              onChange={(e) => setProductForm({...productForm, inventory: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>SKU:</label>
            <input
              type="text"
              value={productForm.sku}
              onChange={(e) => setProductForm({...productForm, sku: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Line Item:</label>
            <select
              value={productForm.lineItemId}
              onChange={(e) => setProductForm({...productForm, lineItemId: e.target.value})}
              required
            >
              <option value="">Select Line Item</option>
              {lineItems.map(item => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Category (Optional):</label>
            <select
              value={productForm.categoryId}
              onChange={(e) => setProductForm({...productForm, categoryId: e.target.value})}
            >
              <option value="">Select Category</option>
              {categories.map(category => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
          </div>
          <button type="submit">Create Product</button>
        </form>
      )}
    </div>
  );
};

export default AddLineItems;