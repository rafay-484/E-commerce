# 🛍️ ProShop - Full-Featured E-Commerce Platform

A modern, feature-rich MERN stack e-commerce platform that rivals Daraz, Alibaba, and Amazon. Built with React, Node.js, Express, MongoDB, and featuring rich animations, role-based access, and complete buyer/seller functionality.

## ✨ Features

### For Buyers
- ✅ Browse & Search products with advanced filtering
- ✅ Filter by category, price range
- ✅ View detailed product information
- ✅ Add products to shopping cart
- ✅ Manage cart items (update quantity, remove items)
- ✅ View seller information and ratings
- ✅ Secure checkout process

### For Sellers
- ✅ Register as a seller with custom store name
- ✅ Add unlimited products to store
- ✅ Edit & delete products
- ✅ View product inventory
- ✅ Track store performance
- ✅ Switch between buyer and seller roles

### General Features
- 🔐 Secure JWT-based authentication
- 🔄 Easy role switching (Buyer ↔ Seller)
- 📱 Fully responsive design
- ✨ Smooth animations and transitions
- 🎨 Beautiful Tailwind CSS styling
- 📊 Mongoose database integration
- 🛡️ Password hashing with bcryptjs
- 📦 Complete error handling

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Installation

#### 1. Clone and Navigate
```bash
cd c:\Users\f2022266378.IPC\Desktop\ecommerce-platform
```

#### 2. Install Backend Dependencies
```bash
npm install
```

#### 3. Install Frontend Dependencies
```bash
cd frontend
npm install
cd ..
```

#### 4. Configure Environment Variables
Create a `.env` file in the root directory:
```
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_jwt_key_here_change_this
STRIPE_SECRET_KEY=sk_test_your_stripe_key
```

#### 5. Start MongoDB
```bash
mongod
```
(Or use MongoDB Atlas cloud database)

#### 6. Run Development Servers

**Terminal 1 - Backend:**
```bash
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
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
```

## 🔐 Authentication Flow

### User Registration
1. User selects role (Buyer/Seller)
2. If seller: User provides store name
3. Password is hashed with bcryptjs
4. JWT token is generated and stored in localStorage

### Login
1. User submits email & password
2. Backend verifies credentials
3. Token returned and stored
4. User redirected to home page

### Role Switching
- Users can switch between buyer/seller mode anytime
- Seller mode shows: Dashboard, Add Product, Store badge
- Buyer mode shows: Browse, Search, Cart

## 🛒 Shopping Cart

### Add to Cart
- Click "Add to Cart" on any product
- Quantity selector available
- Persisted in localStorage

### Cart Management
- Update quantity with +/- buttons
- Remove items individually
- Clear entire cart
- View order summary with total price

## 💰 Payment Integration (Ready for Stripe)

The system is pre-configured to support Stripe payments. To enable:
1. Get Stripe API keys from stripe.com
2. Add to `.env`: `STRIPE_SECRET_KEY=your_key`
3. Implement checkout process

## 🔍 Product Search & Filter

### Search
- Real-time product search by name
- Case-insensitive matching

### Filters
- **Category**: Electronics, Fashion, Home, Sports, Books
- **Price Range**: Minimum and maximum price
- **Reset Filters**: Clear all filters

## 📊 API Endpoints

### User Routes (`/api/users`)
- `POST /register` - Register new user
- `POST /login` - User login
- `PUT /switch-role` - Switch buyer/seller role

### Product Routes (`/api/products`)
- `GET /` - Get all products with filters
- `GET /:id` - Get single product
- `POST /` - Create product (seller only)
- `PUT /:id` - Update product (seller only)
- `DELETE /:id` - Delete product (seller only)
- `GET /seller/:sellerId` - Get seller's products

## 🎨 Design & Animations

### Featured Animations
- `fadeIn` - Smooth fade in effect
- `slideDown` - Slide down entrance
- `slideUp` - Slide up entrance
- `slideLeft/Right` - Horizontal slides
- `zoom` - Scale animation
- `pulse` - Pulsing effect

### Color Scheme
- **Primary**: Blue (#3B82F6)
- **Success**: Green (#10B981)
- **Danger**: Red (#EF4444)
- **Background**: Gray (#F3F4F6)

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check `MONGO_URI` in `.env`
- Verify database name

### Port Already in Use
- Backend uses port 5000
- Frontend uses port 5173
- Change in `.env` if needed

### Module Not Found Errors
- Run `npm install` in both root and frontend folders
- Clear node_modules and reinstall if issues persist

### CORS Issues
- Ensure backend runs on `http://localhost:5000`
- Frontend proxy configured in `vite.config.js`

## 📈 Future Enhancements

- [ ] Stripe payment processing
- [ ] Order tracking
- [ ] Product reviews & ratings
- [ ] Wishlist functionality
- [ ] Admin dashboard
- [ ] Real-time notifications
- [ ] Image upload service
- [ ] Advanced analytics
- [ ] Mobile app
- [ ] Multiple language support

## 📝 License

MIT License - Feel free to use this for learning and commercial projects.

## 👨‍💻 Support

For issues or questions, please create an issue in the repository.

---

**Happy Shopping! 🎉**

Build with ❤️ using MERN Stack
