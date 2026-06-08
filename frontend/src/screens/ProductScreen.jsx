import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

const ProductScreen = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`/api/products/${id}`);
        setProduct(data);
      } catch (error) {
        console.error('Error fetching product', error);
      }
    };
    fetchProduct();
  }, [id]);

  const addToCartHandler = () => {
    for (let i = 0; i < qty; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => {
      navigate('/cart');
    }, 1000);
  };

  return (
    <div className="animate-fadeIn">
      <Link className="text-blue-600 hover:text-blue-800 font-semibold mb-6 inline-flex items-center gap-2" to="/">
        ← Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        {/* Product Image */}
        <div className="animate-slideRight">
          <div className="bg-gradient-to-br from-gray-300 to-gray-400 h-96 rounded-lg flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
            {product.imageUrl ? (
              <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover rounded-lg" />
            ) : (
              <span className="text-gray-600 text-xl">No Image Available</span>
            )}
          </div>
        </div>

        {/* Product Details */}
        <div className="animate-slideLeft">
          <div className="mb-4">
            <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
            <p className="text-gray-600 text-lg">
              By <span className="font-semibold text-blue-600">{product.storeName}</span>
            </p>
          </div>

          {/* Rating and Reviews */}
          <div className="flex items-center gap-4 mb-4 pb-4 border-b">
            <div className="text-2xl">⭐ {product.rating || 'N/A'}</div>
            <span className="text-gray-600">({product.numReviews || 0} reviews)</span>
          </div>

          {/* Price */}
          <div className="bg-gradient-to-r from-green-100 to-green-50 p-4 rounded-lg mb-6 border-2 border-green-300">
            <p className="text-4xl font-bold text-green-600">${product.price}</p>
            <p className="text-sm text-gray-600 mt-2">Free shipping on orders over $50</p>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-lg font-bold mb-2">Description</h3>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          {/* Stock Status and Quantity */}
          <div className="border rounded-lg p-6 mb-6 bg-gray-50 hover:bg-gray-100 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-bold">Availability:</span>
              <span className={`text-xl font-bold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
              </span>
            </div>

            {product.stock > 0 && (
              <div className="mb-4">
                <label className="block font-bold mb-2">Quantity:</label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded-lg font-bold transition-colors"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={qty}
                    onChange={e => setQty(Math.max(1, Math.min(product.stock, parseInt(e.target.value) || 1)))}
                    className="w-16 text-center border-2 rounded-lg p-2 font-bold text-lg"
                  />
                  <button
                    onClick={() => setQty(Math.min(product.stock, qty + 1))}
                    className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded-lg font-bold transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={addToCartHandler}
            disabled={product.stock === 0}
            className={`w-full py-4 font-bold text-lg rounded-lg transition-all transform hover:scale-105 ${
              added
                ? 'bg-green-600 text-white'
                : product.stock > 0
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg'
                : 'bg-gray-400 text-gray-600 cursor-not-allowed'
            }`}
          >
            {added ? '✓ Added to Cart! Redirecting...' : product.stock > 0 ? '🛒 Add to Cart' : 'Out of Stock'}
          </button>

          {/* Seller Info */}
          <div className="border rounded-lg p-4 mt-6 bg-blue-50">
            <h3 className="font-bold text-lg mb-2">📦 Sold by</h3>
            <p className="text-lg">{product.storeName}</p>
            <p className="text-sm text-gray-600 mt-1">⭐ {product.rating || 'N/A'} seller rating</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductScreen;
