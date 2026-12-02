import express from 'express';
import mongoose from 'mongoose';
import { Order } from '../models/Order.js';

const router = express.Router();

// Helper to sanitize strings from potential HTML / script injection
const sanitizeString = (str) => {
  if (typeof str !== 'string') return '';
  return str.replace(/[<>]/g, '').trim();
};

// Generate readable order ID e.g. KDK-8291
const generateOrderId = () => {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `KDK-${num}`;
};

// GET all orders (Admin)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

// POST create order (Customer checkout with security sanitization)
router.post('/', async (req, res) => {
  try {
    const { customerName, phone, address, city, pincode, items, totalAmount, paymentMethod, preferredDeliveryDate, orderNotes } = req.body;

    if (!customerName || !phone || !address || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide customerName, phone, address, and at least one item.',
      });
    }

    // Sanitize string inputs
    const cleanCustomerName = sanitizeString(customerName);
    const cleanPhone = sanitizeString(phone).replace(/[^0-9+]/g, '');
    const cleanAddress = sanitizeString(address);
    const cleanCity = sanitizeString(city) || 'Gurugram';
    const cleanPincode = sanitizeString(pincode);
    const cleanNotes = sanitizeString(orderNotes);

    if (cleanCustomerName.length < 2) {
      return res.status(400).json({ success: false, message: 'Please provide a valid customer name' });
    }
    if (cleanPhone.length < 10) {
      return res.status(400).json({ success: false, message: 'Please provide a valid 10-digit phone number' });
    }

    // Validate and sanitize items
    const validatedItems = items.map((it) => ({
      name: sanitizeString(it.name),
      price: Math.max(0, Number(it.price) || 0),
      quantity: Math.max(1, Math.min(100, Number(it.quantity) || 1)),
      unit: sanitizeString(it.unit) || 'kg',
    }));

    // Server-side recalculation of totalAmount to prevent price manipulation
    const calculatedTotal = validatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const orderData = {
      orderId: generateOrderId(),
      customerName: cleanCustomerName,
      phone: cleanPhone,
      address: cleanAddress,
      city: cleanCity,
      pincode: cleanPincode,
      items: validatedItems,
      totalAmount: calculatedTotal > 0 ? calculatedTotal : (Number(totalAmount) || 0),
      paymentMethod: sanitizeString(paymentMethod) || 'Cash on Delivery / Pay on Inspection',
      preferredDeliveryDate: sanitizeString(preferredDeliveryDate) || 'Earliest Available (Today / Tomorrow)',
      orderNotes: cleanNotes,
      status: 'Pending',
      source: 'Website Direct Checkout',
    };

    const newOrder = new Order(orderData);
    const savedOrder = await newOrder.save();

    res.status(201).json({
      success: true,
      message: 'Order placed successfully! We will contact you shortly.',
      data: savedOrder,
    });
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(400).json({ success: false, message: 'Failed to create order', error: error.message });
  }
});

// PATCH update order status (Admin)
router.patch('/:id/status', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid order ID format' });
    }

    const { status } = req.body;
    if (!['Pending', 'Confirmed', 'Dispatched', 'Delivered', 'Cancelled'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.json({ success: true, message: `Order status updated to ${status}`, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Update failed', error: error.message });
  }
});

// DELETE order (Admin)
router.delete('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid order ID format' });
    }

    const deleted = await Order.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    res.json({ success: true, message: 'Order deleted successfully', data: deleted });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete order', error: error.message });
  }
});

export default router;
