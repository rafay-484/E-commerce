import express from 'express';
import Order from '../models/Order.js';
import { protect } from '../middleware/authMiddleware.js';
import { ordersTotal, checkoutFailures } from '../metrics.js';

const router = express.Router();

const calculatePrices = (orderItems) => {
  const itemsPrice = orderItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingPrice = itemsPrice > 50 ? 0 : 10;
  const taxPrice = Number((itemsPrice * 0.1).toFixed(2));
  const totalPrice = Number((itemsPrice + shippingPrice + taxPrice).toFixed(2));

  return {
    itemsPrice: Number(itemsPrice.toFixed(2)),
    shippingPrice,
    taxPrice,
    totalPrice,
  };
};

// Create a new order
router.post('/', protect, async (req, res) => {
  try {
    const { orderItems, shippingAddress, paymentMethod } = req.body;

    if (!orderItems || orderItems.length === 0) {
      checkoutFailures.inc();
      ordersTotal.inc({ status: 'failed' });
      return res.status(400).json({ message: 'No order items provided' });
    }

    if (!shippingAddress || !paymentMethod) {
      checkoutFailures.inc();
      ordersTotal.inc({ status: 'failed' });
      return res.status(400).json({ message: 'Shipping address and payment method are required' });
    }

    const { taxPrice, shippingPrice, totalPrice } = calculatePrices(orderItems);

    const order = new Order({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod,
      taxPrice,
      shippingPrice,
      totalPrice,
    });

    const createdOrder = await order.save();
    ordersTotal.inc({ status: 'success' });

    res.status(201).json(createdOrder);
  } catch (error) {
    checkoutFailures.inc();
    ordersTotal.inc({ status: 'failed' });
    res.status(500).json({ message: error.message });
  }
});

// Get logged in user's orders
router.get('/myorders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get order by id
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.user._id.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(401).json({ message: 'Not authorized to view this order' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
