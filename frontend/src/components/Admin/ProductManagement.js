import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ProductManagement.css';

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Laptops',
    price: '',
    discount: 0,
    stock: '',
    description: '',
    warranty: '1 Year',
    has3D: false,
    modelType: 'laptop',
    images: []
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/admin/products`);
      if (response.data.success) {
        setProducts(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        discount: parseFloat(formData.discount),
        specs: {}
      };

      if (editingProduct) {
        await axios.put(`${process.env.REACT_APP_API_URL}/api/admin/products/${editingProduct._id}`, data);
      } else {
        await axios.post(`${process.env.REACT_APP_API_URL}/api/admin/products`, data);
      }
      
      fetchProducts();
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Error saving product');
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      discount: product.discount || 0,
      stock: product.stock,
      description: product.description,
      warranty: product.warranty || '1 Year',
      has3D: product.has3D || false,
      modelType: product.modelType || 'laptop',
      images: product.images || []
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`${process.env.REACT_APP_API_URL}/api/admin/products/${id}`);
        fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Error deleting product');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: 'Laptops',
      price: '',
      discount: 0,
      stock: '',
      description: '',
      warranty: '1 Year',
      has3D: false,
      modelType: 'laptop',
      images: []
    });
    setEditingProduct(null);
  };

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div className="product-management">
      <div className="page-header">
        <h1>Product Management</h1>
        <button className="btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
          + Add Product
        </button>
      </div>

      <div className="products-table-container">
        <table className="products-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product._id}>
                <td>
                  {product.images?.[0] && (
                    <img src={product.images[0]} alt={product.name} className="product-thumb" />
                  )}
                </td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>₹{product.price.toLocaleString('en-IN')}</td>
                <td>{product.stock}</td>
                <td>
                  <span className={`status-badge ${product.isActive ? 'active' : 'inactive'}`}>
                    {product.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(product)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(product._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => { setShowModal(false); resetForm(); }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{editingProduct ? 'Edit Product' : 'Add Product'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Product Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    required
                  >
                    <option value="Laptops">Laptops</option>
                    <option value="Computers">Computers</option>
                    <option value="PC Components">PC Components</option>
                    <option value="CCTV">CCTV</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Price (₹)</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Discount (%)</label>
                  <input
                    type="number"
                    value={formData.discount}
                    onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                    min="0"
                    max="100"
                  />
                </div>
                <div className="form-group">
                  <label>Stock</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows="4"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Warranty</label>
                  <input
                    type="text"
                    value={formData.warranty}
                    onChange={(e) => setFormData({ ...formData, warranty: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Has 3D Model</label>
                  <input
                    type="checkbox"
                    checked={formData.has3D}
                    onChange={(e) => setFormData({ ...formData, has3D: e.target.checked })}
                  />
                </div>
                {formData.has3D && (
                  <div className="form-group">
                    <label>Model Type</label>
                    <select
                      value={formData.modelType}
                      onChange={(e) => setFormData({ ...formData, modelType: e.target.value })}
                    >
                      <option value="laptop">Laptop</option>
                      <option value="gpu">GPU</option>
                      <option value="camera">Camera</option>
                      <option value="desktop">Desktop</option>
                    </select>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label>Image URLs (one per line)</label>
                <textarea
                  value={formData.images.join('\n')}
                  onChange={(e) => setFormData({ ...formData, images: e.target.value.split('\n').filter(url => url.trim()) })}
                  rows="3"
                  placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
                />
              </div>

              <div className="modal-actions">
                <button type="submit" className="btn-primary">Save</button>
                <button type="button" className="btn-secondary" onClick={() => { setShowModal(false); resetForm(); }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManagement;

