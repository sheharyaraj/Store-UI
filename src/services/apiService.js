import axios from 'axios';

// Base API URL - adjust this to match your .NET API URL
const API_BASE_URL = 'http://localhost:5098/api'; // Your .NET API URL from launchSettings.json

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// LineItem API calls
export const lineItemService = {
  getAll: () => apiClient.get('/lineitems'),
  getById: (id) => apiClient.get(`/lineitems/${id}`),
  create: (data) => apiClient.post('/lineitems', data),
  update: (id, data) => apiClient.put(`/lineitems/${id}`, data),
  delete: (id) => apiClient.delete(`/lineitems/${id}`),
  exists: (id) => apiClient.get(`/lineitems/${id}/exists`),
};

// Category API calls
export const categoryService = {
  getAll: () => apiClient.get('/categories'),
  getById: (id) => apiClient.get(`/categories/${id}`),
  getByLineItemId: (lineItemId) => apiClient.get(`/categories/bylineitem/${lineItemId}`),
  create: (data) => apiClient.post('/categories', data),
  update: (id, data) => apiClient.put(`/categories/${id}`, data),
  delete: (id) => apiClient.delete(`/categories/${id}`),
  exists: (id) => apiClient.get(`/categories/${id}/exists`),
};

// Product API calls
export const productService = {
  getAll: () => apiClient.get('/products'),
  getById: (id) => apiClient.get(`/products/${id}`),
  getByLineItemId: (lineItemId) => apiClient.get(`/products/bylineitem/${lineItemId}`),
  getByCategoryId: (categoryId) => apiClient.get(`/products/bycategory/${categoryId}`),
  getBySku: (sku) => apiClient.get(`/products/bysku/${sku}`),
  create: (data) => apiClient.post('/products', data),
  update: (id, data) => apiClient.put(`/products/${id}`, data),
  delete: (id) => apiClient.delete(`/products/${id}`),
  exists: (id) => apiClient.get(`/products/${id}/exists`),
};

// Inventory API calls
export const inventoryService = {
  getAll: () => apiClient.get('/inventory'),
  getById: (id) => apiClient.get(`/inventory/${id}`),
  getByProductId: (productId) => apiClient.get(`/inventory/byproduct/${productId}`),
  getTotalQuantityByProductId: (productId) => apiClient.get(`/inventory/totalquantity/${productId}`),
  create: (data) => apiClient.post('/inventory', data),
  update: (id, data) => apiClient.put(`/inventory/${id}`, data),
  delete: (id) => apiClient.delete(`/inventory/${id}`),
  exists: (id) => apiClient.get(`/inventory/${id}/exists`),
};

// Sales API calls
export const salesService = {
  getAll: () => apiClient.get('/sales'),
  getById: (id) => apiClient.get(`/sales/${id}`),
  getBySaleNumber: (saleNumber) => apiClient.get(`/sales/bysalenumber/${saleNumber}`),
  getByDateRange: (startDate, endDate) => apiClient.get(`/sales/bydaterange?startDate=${startDate}&endDate=${endDate}`),
  getByCustomerName: (customerName) => apiClient.get(`/sales/bycustomer/${customerName}`),
  getTotalSalesAmount: () => apiClient.get('/sales/totalsales'),
  getTotalSalesAmountByDateRange: (startDate, endDate) => apiClient.get(`/sales/totalsales/bydaterange?startDate=${startDate}&endDate=${endDate}`),
  create: (data) => apiClient.post('/sales', data),
  update: (id, data) => apiClient.put(`/sales/${id}`, data),
  delete: (id) => apiClient.delete(`/sales/${id}`),
  exists: (id) => apiClient.get(`/sales/${id}/exists`),
};

// Sale Details API calls
export const saleDetailsService = {
  getAll: () => apiClient.get('/saledetails'),
  getById: (id) => apiClient.get(`/saledetails/${id}`),
  getBySaleId: (saleId) => apiClient.get(`/saledetails/bysale/${saleId}`),
  getByProductId: (productId) => apiClient.get(`/saledetails/byproduct/${productId}`),
  getTotalQuantitySoldByProductId: (productId) => apiClient.get(`/saledetails/totalquantitysold/${productId}`),
  getTotalSalesAmountByProductId: (productId) => apiClient.get(`/saledetails/totalsalesamount/${productId}`),
  create: (data) => apiClient.post('/saledetails', data),
  update: (id, data) => apiClient.put(`/saledetails/${id}`, data),
  delete: (id) => apiClient.delete(`/saledetails/${id}`),
  exists: (id) => apiClient.get(`/saledetails/${id}/exists`),
};

// Error handling interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default apiClient;