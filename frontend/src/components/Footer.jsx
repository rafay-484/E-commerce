import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white mt-12">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold mb-4">🛍️ ProShop</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your one-stop e-commerce platform for everything. Buy, sell, and shop with confidence on ProShop.
            </p>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-bold text-lg mb-4">Help & Support</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
              <li><Link to="/" className="hover:text-blue-400 transition-colors">FAQs</Link></li>
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Shipping Info</Link></li>
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Returns</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><Link to="/" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Blog</Link></li>
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Careers</Link></li>
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Press</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-lg mb-4">Newsletter</h4>
            <p className="text-gray-300 text-sm mb-3">Subscribe to get special offers & updates</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Your email" className="flex-grow px-3 py-2 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded font-bold transition-colors">Subscribe</button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; 2024 ProShop. All rights reserved.
          </p>
          <div className="flex gap-6 text-gray-400 text-sm">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
