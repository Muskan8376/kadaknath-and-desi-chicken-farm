import express from 'express';
import mongoose from 'mongoose';
import { Inquiry } from '../models/Inquiry.js';

const router = express.Router();

const sanitizeString = (str) => {
  if (typeof str !== 'string') return '';
  return str.replace(/[<>]/g, '').trim();
};

// GET all inquiries (Admin)
router.get('/', async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json({ success: true, count: inquiries.length, data: inquiries });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

// POST new customer inquiry (Sanitized)
router.post('/', async (req, res) => {
  try {
    const { name, phone, email, address, inquiryType, message } = req.body;
    if (!name || !phone || !message) {
      return res.status(400).json({ success: false, message: 'Name, phone, and message are required' });
    }

    const cleanName = sanitizeString(name);
    const cleanPhone = sanitizeString(phone).replace(/[^0-9+]/g, '');
    const cleanEmail = sanitizeString(email);
    const cleanAddress = sanitizeString(address);
    const cleanType = sanitizeString(inquiryType) || 'General Inquiry';
    const cleanMessage = sanitizeString(message);

    if (cleanName.length < 2) {
      return res.status(400).json({ success: false, message: 'Please provide a valid name' });
    }
    if (cleanPhone.length < 10) {
      return res.status(400).json({ success: false, message: 'Please provide a valid 10-digit phone number' });
    }

    const inquiry = new Inquiry({
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      address: cleanAddress,
      inquiryType: cleanType,
      message: cleanMessage,
      status: 'New',
    });

    const saved = await inquiry.save();
    res.status(201).json({ success: true, message: 'Inquiry received! We will call/WhatsApp you soon.', data: saved });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Failed to submit inquiry', error: error.message });
  }
});

// PATCH inquiry status
router.patch('/:id/status', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid inquiry ID format' });
    }

    const { status } = req.body;
    const updated = await Inquiry.findByIdAndUpdate(req.params.id, { status: sanitizeString(status) }, { new: true });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }
    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Update failed', error: error.message });
  }
});

// DELETE inquiry (Admin)
router.delete('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid inquiry ID format' });
    }

    const deleted = await Inquiry.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }
    res.json({ success: true, message: 'Inquiry deleted successfully', data: deleted });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete inquiry', error: error.message });
  }
});

export default router;
