// src/components/AddStockForm.js
import React, { useState } from 'react';
import { useStock } from '../context/StockCon';

const AddStockForm = () => {
  const { dispatch } = useStock();
  const [formData, setFormData] = useState({
    symbol: '',
    name: '',
    shares: '',
    price: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newStock = {
      id: Date.now(),
      ...formData,
      shares: Number(formData.shares),
      price: Number(formData.price),
    };
    dispatch({ type: 'ADD_STOCK', payload: newStock });
    setFormData({ symbol: '', name: '', shares: '', price: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="symbol"
        value={formData.symbol}
        onChange={handleChange}
        placeholder="Symbol"
        required
      />
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Name"
        required
      />
      <input
        name="shares"
        value={formData.shares}
        onChange={handleChange}
        placeholder="Shares"
        type="number"
        required
      />
      <input
        name="price"
        value={formData.price}
        onChange={handleChange}
        placeholder="Price"
        type="number"
        required
      />
      <button type="submit">Add Stock</button>
    </form>
  );
};

export default AddStockForm;
