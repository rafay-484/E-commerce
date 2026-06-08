import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';

const CartScreen = () => {
  const { cartItems, removeFromCart, updateQty, clearCart } = useCart();
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    setTotal(totalPrice);
  }, [cartItems]);

  return (
    <div className="animate-fadeIn">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
          <Link to="/" className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {cartItems.map(item => (
                <div key={item._id} className="flex gap-4 border p-4 rounded-lg shadow hover:shadow-lg transition-shadow animate-slideUp">
                  <div className="w-24 h-24 bg-gray-200 rounded flex-shrink-0 flex items-center justify-center">
                    {item.imageUrl ? <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover rounded" /> : <span>No Image</span>}
                  </div>
                  <div className="flex-grow">
                    <Link to={`/product/${item._id}`} className="text-lg font-semibold hover:underline">{item.name}</Link>
                    <p className="text-gray-600 text-sm mb-2">${item.price}</p>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQty(item._id, item.qty - 1)} className="bg-gray-200 px-2 py-1 rounded hover:bg-gray-300">−</button>
                      <input type="number" value={item.qty} onChange={e => updateQty(item._id, parseInt(e.target.value))} className="w-12 text-center border rounded p-1" />
                      <button onClick={() => updateQty(item._id, item.qty + 1)} className="bg-gray-200 px-2 py-1 rounded hover:bg-gray-300">+</button>
                    </div>
                  </div>
                  <div className="text-right flex flex-col justify-between">
                    <p className="font-bold">${(item.price * item.qty).toFixed(2)}</p>
                    <button onClick={() => removeFromCart(item._id)} className="text-red-600 hover:text-red-800 text-sm font-semibold">Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border rounded-lg p-6 shadow-lg h-fit sticky top-20 animate-slideLeft bg-gradient-to-b from-blue-50 to-white">
            <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4 text-lg">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span className="text-green-600">FREE</span>
              </div>
              <div className="border-t pt-3 flex justify-between font-bold text-xl">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <button onClick={() => navigate('/checkout')} className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-bold transition-colors mb-3">
              Proceed to Checkout
            </button>
            <button onClick={clearCart} className="w-full bg-gray-200 text-gray-800 py-2 rounded hover:bg-gray-300 text-sm">
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartScreen;
