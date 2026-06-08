import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const RegisterScreen = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [asSeller, setAsSeller] = useState(false);
  const [storeName, setStoreName] = useState('');

  const { register } = useAuth();
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      if (asSeller && !storeName) {
        return alert("Store Name is required for Sellers");
      }
      await register(name, email, password, asSeller, storeName);
      navigate('/');
    } catch (err) {
      alert('Error registering user');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow-lg">
      <h1 className="text-3xl font-bold mb-4 text-center">Register</h1>
      <form onSubmit={submitHandler}>
        <div className="mb-4">
          <label className="block mb-2 font-bold">Full Name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)}
            className="w-full p-2 border rounded" required />
        </div>
        <div className="mb-4">
          <label className="block mb-2 font-bold">Email Address</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)}
            className="w-full p-2 border rounded" required />
        </div>
        <div className="mb-4">
          <label className="block mb-2 font-bold">Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)}
            className="w-full p-2 border rounded" required />
        </div>

        <div className="mb-4 border p-4 bg-gray-50 rounded">
          <label className="flex items-center space-x-2 font-bold cursor-pointer">
            <input type="checkbox" checked={asSeller} onChange={e => setAsSeller(e.target.checked)} />
            <span>I want to sell products (Register as Seller)</span>
          </label>
          {asSeller && (
            <div className="mt-4">
              <label className="block mb-2 font-bold text-sm">Store Name</label>
              <input type="text" value={storeName} onChange={e => setStoreName(e.target.value)}
                className="w-full p-2 border rounded text-sm" placeholder="Enter your business/store name" />
            </div>
          )}
        </div>

        <button type="submit" className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">
          Register
        </button>
      </form>
      <div className="mt-4 text-center">
        Have an Account? <Link to="/login" className="text-blue-600 underline">Login</Link>
      </div>
    </div>
  );
};

export default RegisterScreen;
