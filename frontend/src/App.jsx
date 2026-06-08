import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeScreen from './screens/HomeScreen';
import ProductScreen from './screens/ProductScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import AddProductScreen from './screens/AddProductScreen';
import SellerDashboardScreen from './screens/SellerDashboardScreen';
import OrderScreen from './screens/OrderScreen';

const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="flex flex-col min-h-screen bg-gray-100">
            <Header />
            <main className="flex-grow py-6">
              <div className="container mx-auto px-4">
                <Routes>
                  <Route path="/" element={<HomeScreen />} />
                  <Route path="/product/:id" element={<ProductScreen />} />
                  <Route path="/login" element={<LoginScreen />} />
                  <Route path="/register" element={<RegisterScreen />} />
                  <Route path="/cart" element={<CartScreen />} />
                  <Route path="/checkout" element={<CheckoutScreen />} />
                  <Route path="/order/:id" element={<OrderScreen />} />
                  <Route path="/add-product" element={<AddProductScreen />} />
                  <Route path="/seller/dashboard" element={<SellerDashboardScreen />} />
                </Routes>
              </div>
            </main>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
