import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const OrderScreen = () => {
  const { id } = useParams();
  const { userInfo } = useAuth();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo?.token}`,
          },
        };
        const { data } = await axios.get(`/api/orders/${id}`, config);
        setOrder(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load order');
      }
    };

    if (userInfo?.token) {
      fetchOrder();
    }
  }, [id, userInfo]);

  if (error) {
    return <div className="bg-red-50 text-red-700 p-4 rounded-lg">{error}</div>;
  }

  if (!order) {
    return <div className="text-center py-12 text-gray-600">Loading order...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
      <h1 className="text-3xl font-bold mb-2">Order Confirmation</h1>
      <p className="text-gray-600 mb-6">Order #{order._id}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h2 className="font-bold text-lg mb-2">Shipping Address</h2>
          <p>{order.shippingAddress.address}</p>
          <p>{order.shippingAddress.city}</p>
          <p>{order.shippingAddress.postalCode}</p>
          <p>{order.shippingAddress.country}</p>
        </div>
        <div>
          <h2 className="font-bold text-lg mb-2">Payment</h2>
          <p>Method: {order.paymentMethod}</p>
          <p>Status: {order.isPaid ? 'Paid' : 'Pending'}</p>
        </div>
      </div>

      <div className="mt-6 border-t pt-6">
        <h2 className="font-bold text-lg mb-3">Items</h2>
        <div className="space-y-3">
          {order.orderItems.map((item) => (
            <div key={item.product} className="flex justify-between border-b pb-2">
              <span>{item.name} x {item.qty}</span>
              <span>${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex justify-between font-bold text-lg">
        <span>Total</span>
        <span>${order.totalPrice.toFixed(2)}</span>
      </div>

      <div className="mt-8 flex gap-3">
        <Link to="/" className="bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold">
          Continue Shopping
        </Link>
        <Link to="/cart" className="bg-gray-200 px-5 py-3 rounded-lg font-semibold">
          Back to Cart
        </Link>
      </div>
    </div>
  );
};

export default OrderScreen;
