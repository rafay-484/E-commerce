import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AddProductScreen = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [stock, setStock] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const { userInfo } = useAuth();
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const config = {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      };

      const { data } = await axios.post(
        '/api/products',
        { name, description, price: parseFloat(price), category, stock: parseInt(stock), imageUrl },
        config
      );

      alert('Product added successfully!');
      navigate('/seller/dashboard');
    } catch (error) {
      alert('Error adding product: ' + error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 border rounded-lg shadow-lg animate-fadeIn">
      <h1 className="text-3xl font-bold mb-6 text-center">Add New Product</h1>

      <form onSubmit={submitHandler} className="space-y-4">
        <div>
          <label className="block mb-2 font-bold">Product Name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} required
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        <div>
          <label className="block mb-2 font-bold">Description</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} required rows="4"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-2 font-bold">Price ($)</label>
            <input type="number" step="0.01" value={price} onChange={e => setPrice(e.target.value)} required
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div>
            <label className="block mb-2 font-bold">Stock Quantity</label>
            <input type="number" value={stock} onChange={e => setStock(e.target.value)} required
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>

        <div>
          <label className="block mb-2 font-bold">Category</label>
          <select value={category} onChange={e => setCategory(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Home</option>
            <option>Sports</option>
            <option>Books</option>
          </select>
        </div>

        <div>
          <label className="block mb-2 font-bold">Image URL</label>
          <input type="url" value={imageUrl} onChange={e => setImageUrl(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        <button type="submit" disabled={loading}
          className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 font-bold transition-colors disabled:bg-gray-400">
          {loading ? 'Adding...' : 'Add Product'}
        </button>
      </form>
    </div>
  );
};

export default AddProductScreen;
