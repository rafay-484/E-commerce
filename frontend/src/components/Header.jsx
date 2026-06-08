import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { userInfo, logout, switchRole } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const logoutHandler = () => {
    logout();
    navigate('/login');
    setShowDropdown(false);
  };

  const roleSwitchHandler = async () => {
    let storeName = "";
    if (userInfo.activeRole === 'buyer' && !userInfo.isSeller) {
      storeName = prompt("Enter your store name to become a seller:");
      if (!storeName) return;
    }
    await switchRole(storeName);
    setShowDropdown(false);
  };

  return (
    <header className="bg-gradient-to-r from-blue-700 to-purple-700 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center p-4">
        <Link to="/" className="text-3xl font-bold hover:text-blue-200 transition-colors">
          🛍️ ProShop
        </Link>

        {userInfo && userInfo.activeRole === 'seller' && (
          <span className="bg-green-500 px-4 py-1 rounded-full text-sm font-bold animate-pulse">
            ⭐ Seller Mode Active
          </span>
        )}

        <nav className="flex space-x-6 items-center">
          {userInfo && userInfo.activeRole === 'seller' && (
            <Link to="/seller/dashboard" className="hover:text-blue-200 transition-colors font-semibold">
              📊 Dashboard
            </Link>
          )}

          <Link to="/cart" className="relative hover:text-blue-200 transition-colors flex items-center">
            <span className="text-xl">🛒</span>
            {cartItems.length > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartItems.length}
              </span>
            )}
          </Link>

          {userInfo ? (
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="font-semibold flex items-center hover:text-blue-200 transition-colors gap-2 bg-blue-600 px-4 py-2 rounded-lg"
              >
                {userInfo.name}
                <span className="text-lg">▼</span>
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-white text-black rounded-lg shadow-2xl z-50 overflow-hidden animate-slideDown">
                  <div className="px-4 py-3 border-b bg-gradient-to-r from-blue-50 to-purple-50 font-bold">
                    <p className="text-sm">Logged in as:</p>
                    <p className="text-lg">{userInfo.email}</p>
                    <p className="text-xs text-blue-600 mt-1">Role: {userInfo.activeRole.toUpperCase()}</p>
                  </div>

                  {userInfo.isSeller && (
                    <div>
                      <Link
                        to="/seller/dashboard"
                        onClick={() => setShowDropdown(false)}
                        className="block w-full text-left px-4 py-3 hover:bg-blue-100 text-blue-600 font-bold border-b"
                      >
                        📊 Seller Dashboard
                      </Link>
                      <Link
                        to="/add-product"
                        onClick={() => setShowDropdown(false)}
                        className="block w-full text-left px-4 py-3 hover:bg-blue-100 text-green-600 font-bold border-b"
                      >
                        ➕ Add Product
                      </Link>
                    </div>
                  )}

                  <button
                    onClick={roleSwitchHandler}
                    className="block w-full text-left px-4 py-3 hover:bg-purple-100 font-semibold text-purple-600 border-b transition-colors"
                  >
                    🔄 Switch to {userInfo.activeRole === 'buyer' ? 'Seller' : 'Buyer'} View
                  </button>

                  <button
                    onClick={logoutHandler}
                    className="block w-full text-left px-4 py-3 hover:bg-red-100 text-red-600 font-bold transition-colors"
                  >
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="font-semibold px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors">
              Sign In
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
