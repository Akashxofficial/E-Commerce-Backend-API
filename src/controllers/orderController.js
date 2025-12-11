// src/controllers/orderController.js

const Order = require('../models/Order');
const Product = require('../models/Product'); // used to lookup product price/availability

// CREATE ORDER
exports.createOrder = async (req, res, next) => {
  try {
    const { items, shippingAddress } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'No items provided' });
    }

    let orderItems = [];
    let total = 0;

    // build order items and compute total
    for (const it of items) {
      // expecting each item to have productId and optional quantity
      if (!it.productId) {
        return res.status(400).json({ message: 'Each item must include productId' });
      }

      const product = await Product.findById(it.productId);
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${it.productId}` });
      }

      const qty = Number(it.quantity) > 0 ? Number(it.quantity) : 1;

      orderItems.push({
        product: product._id,
        quantity: qty,
        price: product.price
      });

      total += product.price * qty;
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingAddress: shippingAddress || {},
      totalAmount: total,
      paymentStatus: 'pending'
    });

    return res.status(201).json(order);
  } catch (err) {
    return next(err);
  }
};

// GET ORDERS FOR LOGGED-IN USER
exports.getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('items.product');
    return res.json(orders);
  } catch (err) {
    return next(err);
  }
};

// GET ALL ORDERS (ADMIN)
exports.getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email') // populate basic user info if User model has those fields
      .populate('items.product');

    return res.json(orders);
  } catch (err) {
    return next(err);
  }
};

// MOCK PAYMENT: toggles paymentStatus to 'paid' or 'failed' (simulate gateway)
exports.mockPay = async (req, res, next) => {
  try {
    const { id } = req.params;
    const order = await Order.findById(id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    // only owner or admin can trigger payment
    if (
      order.user.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    // simulate payment result
    const success = Math.random() > 0.1; // 90% success rate
    order.paymentStatus = success ? 'paid' : 'failed';
    await order.save();

    return res.json({ id: order._id, paymentStatus: order.paymentStatus });
  } catch (err) {
    return next(err);
  }
};
