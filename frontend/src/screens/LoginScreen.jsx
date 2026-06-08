import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      alert('Invalid email or password');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow-lg">
      <h1 className="text-3xl font-bold mb-4 text-center">Sign In</h1>
      <form onSubmit={submitHandler}>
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
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Sign In
        </button>
      </form>
      <div className="mt-4 text-center">
        New Customer? <Link to="/register" className="text-blue-600 underline">Register</Link>
      </div>
    </div>
  );
};

export default LoginScreen;
