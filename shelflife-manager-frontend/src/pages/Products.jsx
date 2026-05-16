import React, { useContext, useState } from 'react';
import { StateContext } from '../context/StateContext.jsx';
import ProductForm from '../components/ProductForm.jsx';

const Products = () => {
  const { state, dispatch, deleteProduct, fetchData } = useContext(StateContext);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      dispatch({ type: 'DELETE_PRODUCT', payload: id });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
    }
  };

  return (
    <div className="content-container">
      <div className="content-header">
        <h2 className="content-title">Product Inventory</h2>
        <button onClick={() => setIsModalOpen(true)} className="add-button">
          + Add Product
        </button>
      </div>
      <div className="product-table-container">
        <table className="product-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Expiration Date</th>
              <th>Quantity</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {state.products.map(product => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.expirationDate}</td>
                <td>{product.quantity}</td>
                <td>{product.category}</td>
                <td>
                  <button onClick={() => handleDelete(product.id)} className="delete-button">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {isModalOpen && <ProductForm onClose={() => setIsModalOpen(false)} onAddSuccess={fetchData} />}
    </div>
  );
};

export default Products;
