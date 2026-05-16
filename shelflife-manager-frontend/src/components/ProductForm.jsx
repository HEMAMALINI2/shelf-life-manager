import React, { useState, useContext } from 'react';
import { StateContext } from '../context/StateContext.jsx';

const ProductForm = ({ onClose, onAddSuccess }) => {
  const { dispatch, createProduct } = useContext(StateContext);
  const [newProduct, setNewProduct] = useState({ name: '', expirationDate: '', quantity: '', category: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProduct({ ...newProduct, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const createdProduct = await createProduct(newProduct);
      dispatch({ type: 'ADD_PRODUCT', payload: createdProduct });
      onClose(); // Close modal on success
      if (onAddSuccess) onAddSuccess(); // Refresh data in parent component if needed
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button onClick={onClose} className="modal-close-button">&times;</button>
        <h3 className="modal-title">Add New Product</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Product Name"
              value={newProduct.name}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="date"
              name="expirationDate"
              value={newProduct.expirationDate}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              value={newProduct.quantity}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="text"
              name="category"
              placeholder="Category"
              value={newProduct.category}
              onChange={handleInputChange}
              required
            />
          </div>
          <button type="submit" className="form-submit-button">
            Create Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
