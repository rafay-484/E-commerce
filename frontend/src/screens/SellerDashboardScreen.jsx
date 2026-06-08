import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SellerDashboardScreen = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const { userInfo } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!userInfo || userInfo.activeRole !== 'seller') {
      navigate('/');
      return;
    }
    fetchSellerProducts();
  }, []);

  const fetchSellerProducts = async () => {
    try {
      const config = {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      };
      const { data } = await axios.get(`/api/products/seller/${userInfo._id}`, config);
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        const config = {
          headers: { Authorization: `Bearer ${userInfo.token}` },
        };
        await axios.delete(`/api/products/${id}`, config);
        setProducts(products.filter(p => p._id !== id));
        alert('Product deleted successfully!');
      } catch (error) {
        alert('Error deleting product');
      }
    }
  };

  const updateProduct = async (id) => {
    try {
      const config = {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      };
      await axios.put(`/api/products/${id}`, editData, config);
      setEditingId(null);
      fetchSellerProducts();
      alert('Product updated successfully!');
    } catch (error) {
      alert('Error updating product');
    }
  };

  return (
    <div className="animate-fadeIn">
      <div className="flex justify-between items-center mb-6 animate-slideDown">
        <div>
          <h1 className="text-3xl font-bold">Seller Dashboard</h1>
          <p className="text-gray-600">Store: {userInfo.storeName}</p>
        </div>
        <Link to="/add-product" className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 font-bold transition-colors">
          + Add Product
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-10">Loading...</div>
      ) : products.length === 0 ? (
        <div className="text-center py-10 border rounded-lg bg-gray-50">
          <p className="text-xl text-gray-600 mb-4">No products yet. Start by adding one!</p>
          <Link to="/add-product" className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Add First Product
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {products.map((product, idx) => (
            <div key={product._id} className="border rounded-lg p-6 shadow-lg hover:shadow-xl transition-all animate-slideUp" style={{ animationDelay: `${idx * 0.1}s` }}>
              {editingId === product._id ? (
                <div className="space-y-3">
                  <input type="text" defaultValue={product.name} onChange={e => setEditData({ ...editData, name: e.target.value })} className="w-full p-2 border rounded" />
                  <textarea defaultValue={product.description} onChange={e => setEditData({ ...editData, description: e.target.value })} className="w-full p-2 border rounded" rows="2" />
                  <input type="number" step="0.01" defaultValue={product.price} onChange={e => setEditData({ ...editData, price: e.target.value })} className="w-full p-2 border rounded" />
                  <input type="number" defaultValue={product.stock} onChange={e => setEditData({ ...editData, stock: e.target.value })} className="w-full p-2 border rounded" />
                  <div className="flex gap-2">
                    <button onClick={() => updateProduct(product._id)} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Save</button>
                    <button onClick={() => setEditingId(null)} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="flex justify-between items-start">
                  <div className="flex-grow">
                    <Link to={`/product/${product._id}`} className="text-xl font-bold hover:text-blue-600">{product.name}</Link>
                    <p className="text-gray-600 text-sm mb-2">{product.description.substring(0, 100)}...</p>
                    <div className="flex gap-6 text-sm font-semibold">
                      <span>Price: <span className="text-green-600">${product.price}</span></span>
                      <span>Stock: <span className={product.stock > 0 ? 'text-blue-600' : 'text-red-600'}>{product.stock}</span></span>
                      <span>Rating: {product.rating || 'N/A'}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditingId(product._id)} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 font-bold">Edit</button>
                    <button onClick={() => deleteProduct(product._id)} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 font-bold">Delete</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SellerDashboardScreen;
