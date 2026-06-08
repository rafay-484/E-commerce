import express from 'express';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'secret', { expiresIn: '30d' });
};

// @desc    Register a new user
// @route   POST /api/users/register
router.post('/register', async (req, res) => {
  const { name, email, password, asSeller, storeName } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const user = await User.create({
    name,
    email,
    password,
    isSeller: asSeller || false,
    activeRole: asSeller ? 'seller' : 'buyer',
    storeName: asSeller ? storeName : undefined,
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      isSeller: user.isSeller,
      activeRole: user.activeRole,
      storeName: user.storeName,
      token: generateToken(user._id),
    });
  } else {
    res.status(400).json({ message: 'Invalid user data' });
  }
});

// @desc    Auth user & get token
// @route   POST /api/users/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      isSeller: user.isSeller,
      activeRole: user.activeRole,
      storeName: user.storeName,
      token: generateToken(user._id),
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
});

// @desc    Switch User Role
// @route   PUT /api/users/switch-role
router.put('/switch-role', protect, async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    if (user.activeRole === 'buyer' && !user.isSeller) {
      user.isSeller = true;
      user.activeRole = 'seller';
      user.storeName = req.body.storeName || `${user.name}'s Store`;
    } else {
      user.activeRole = user.activeRole === 'buyer' ? 'seller' : 'buyer';
    }

    const updatedUser = await user.save();
    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      isAdmin: updatedUser.isAdmin,
      isSeller: updatedUser.isSeller,
      activeRole: updatedUser.activeRole,
      storeName: updatedUser.storeName,
      token: generateToken(updatedUser._id),
    });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});

export default router;