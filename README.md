# 🛍️ ProShop - Full-Featured E-Commerce Platform

A modern, feature-rich MERN stack e-commerce platform.

## ✨ Features

### For Buyers
-  Browse & Search products with advanced filtering
-  Filter by category, price range
-  View detailed product information
-  Add products to shopping cart
-  Manage cart items (update quantity, remove items)
-  View seller information and ratings
-  Secure checkout process

### For Sellers
-  Register as a seller with custom store name
-  Add unlimited products to store
-  Edit & delete products
-  View product inventory
-  Track store performance
-  Switch between buyer and seller roles

### General Features
-  Secure JWT-based authentication
-  Easy role switching (Buyer ↔ Seller)
-  Fully responsive design
-  Smooth animations and transitions
-  Beautiful Tailwind CSS styling
-  Mongoose database integration
-  Password hashing with bcryptjs
-  Complete error handling

### Observability Features
-  Prometheus metrics at `/metrics`
-  Request latency histogram
-  Cart-state telemetry
-  Order success and failure counters
-  Prometheus alert rule for checkout failures
-  Grafana dashboard JSON included
-  Helm chart for the app
-  Helm chart for the monitoring stack
-  Grafana datasource and dashboard provisioning files

## 📁 Project Structure

ecommerce-platform/
├── backend/
│   ├── models/
│   │   ├── User.js           # User schema (Buyer/Seller/Admin)
│   │   ├── Product.js        # Product schema with seller reference
│   │   └── Order.js          # Order schema
│   ├── routes/
│   │   ├── userRoutes.js     # Auth endpoints
│   │   └── productRoutes.js  # Product CRUD endpoints
│   ├── middleware/
│   │   ├── authMiddleware.js # JWT verification
│   │   └── errorMiddleware.js# Error handling
│   └── server.js             # Express server setup
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   └── Footer.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx   # User authentication
│   │   │   └── CartContext.jsx   # Shopping cart state
│   │   ├── screens/
│   │   │   ├── HomeScreen.jsx
│   │   │   ├── ProductScreen.jsx
│   │   │   ├── CartScreen.jsx
│   │   │   ├── LoginScreen.jsx
│   │   │   ├── RegisterScreen.jsx
│   │   │   ├── AddProductScreen.jsx
│   │   │   └── SellerDashboardScreen.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js
│   └── package.json
├── .env
└── package.json
