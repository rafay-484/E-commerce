import React, { useMemo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const CheckoutScreen = () => {
  const { cartItems, clearCart } = useCart();
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: '',
    paymentMethod: 'Cash on Delivery',
  });

  const summary = useMemo(() => {
    const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    const shippingPrice = itemsPrice > 50 ? 0 : 10;
    const taxPrice = Number((itemsPrice * 0.1).toFixed(2));
    const totalPrice = Number((itemsPrice + shippingPrice + taxPrice).toFixed(2));

    return {
      itemsPrice: Number(itemsPrice.toFixed(2)),
      shippingPrice,
      taxPrice,
      totalPrice,
    };
  }, [cartItems]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!userInfo) {
      navigate('/login');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const config = {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      const payload = {
        orderItems: cartItems.map((item) => ({
          name: item.name,
          qty: item.qty,
          image: item.imageUrl,
          price: item.price,
          product: item._id,
        })),
        shippingAddress: {
          address: form.address,
          city: form.city,
          postalCode: form.postalCode,
          country: form.country,
        },
        paymentMethod: form.paymentMethod,
      };

      const { data } = await axios.post('/api/orders', payload, config);
      clearCart();
      navigate(`/order/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to place order');
    } finally {
      setLoading(false);
    }
  };

  if (!cartItems.length) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-gray-600 mb-6">Add a few products before checking out.</p>
        <Link to="/" className="inline-block bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <form onSubmit={submitHandler} className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-lg space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Checkout</h1>
          <p className="text-gray-600 mt-2">Complete your shipping details and place the order.</p>
        </div>

        {error && <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg border border-red-200">{error}</div>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            required
            placeholder="Address"
            className="border rounded-lg p-3"
          />
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            required
            placeholder="City"
            className="border rounded-lg p-3"
          />
          <input
            name="postalCode"
            value={form.postalCode}
            onChange={handleChange}
            required
            placeholder="Postal Code"
            className="border rounded-lg p-3"
          />
          <input
            name="country"
            value={form.country}
            onChange={handleChange}
            required
            placeholder="Country"
            className="border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">Payment Method</label>
          <select
            name="paymentMethod"
            value={form.paymentMethod}
            onChange={handleChange}
            className="border rounded-lg p-3 w-full"
          >
            <option>Cash on Delivery</option>
            <option>Stripe</option>
            <option>Bank Transfer</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold disabled:opacity-60"
        >
          {loading ? 'Placing order...' : 'Place Order'}
        </button>
      </form>

      <aside className="bg-white p-6 rounded-2xl shadow-lg h-fit sticky top-24">
        <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
        <div className="space-y-3 text-gray-700">
          <div className="flex justify-between"><span>Items</span><span>${summary.itemsPrice.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>${summary.shippingPrice.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>Tax</span><span>${summary.taxPrice.toFixed(2)}</span></div>
          <div className="border-t pt-3 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>${summary.totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default CheckoutScreen;
