import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const HomeScreen = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts();
  }, [search, category, minPrice, maxPrice]);

  const fetchProducts = async () => {
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (category) params.append('category', category);
      if (minPrice) params.append('minPrice', minPrice);
      if (maxPrice) params.append('maxPrice', maxPrice);

      const { data } = await axios.get(`/api/products?${params.toString()}`);
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products', error);
    }
  };

  return (
    <div className="animate-fadeIn">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-6 text-center text-gray-900">Welcome to ProShop</h1>

        {/* Search Bar */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 rounded-lg shadow-lg mb-6 animate-slideDown">
          <input
            type="text"
            placeholder="Search for products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full p-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-white"
          />
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 animate-slideUp">
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Home">Home & Garden</option>
            <option value="Sports">Sports</option>
            <option value="Books">Books</option>
          </select>

          <input
            type="number"
            placeholder="Min Price"
            value={minPrice}
            onChange={e => setMinPrice(e.target.value)}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            placeholder="Max Price"
            value={maxPrice}
            onChange={e => setMaxPrice(e.target.value)}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={() => { setSearch(''); setCategory(''); setMinPrice(''); setMaxPrice(''); }}
            className="bg-gray-300 hover:bg-gray-400 p-3 rounded-lg font-semibold transition-colors"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-xl text-gray-600">No products found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, idx) => (
            <div key={product._id} className="border rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden animate-zoom" style={{ animationDelay: `${idx * 0.1}s` }}>
              <Link to={`/product/${product._id}`}>
                <div className="bg-gradient-to-br from-gray-200 to-gray-300 h-48 w-full flex items-center justify-center hover:from-gray-300 hover:to-gray-400 transition-all">
                  {product.imageUrl ? <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" /> : <span className="text-gray-500">No Image</span>}
                </div>
                <div className="p-4">
                  <h2 className="text-lg font-semibold hover:text-blue-600 truncate">{product.name}</h2>
                  <p className="text-sm text-gray-600 mb-2">{product.storeName}</p>
                  <p className="text-2xl font-bold text-green-600 mb-2">${product.price}</p>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-yellow-500">★ {product.rating || 'N/A'}</span>
                    <span className={`font-bold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
                    </span>
                  </div>
                </div>
              </Link>
              <button
                onClick={() => addToCart(product)}
                disabled={product.stock === 0}
                className={`w-full py-2 font-bold transition-colors ${
                  product.stock > 0
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-400 text-gray-600 cursor-not-allowed'
                }`}
              >
                {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomeScreen;
