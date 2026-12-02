import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: false,
  },
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  unit: {
    type: String,
    default: 'item',
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
  },
  image: {
    type: String,
  },
});

const orderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      unique: true,
      required: true,
    },
    customerName: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      default: '',
    },
    address: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      default: 'Gurugram',
    },
    pincode: {
      type: String,
      default: '',
    },
    items: [orderItemSchema],
    totalAmount: {
      type: Number,
      required: true,
    },
    paymentMethod: {
      type: String,
      enum: ['Cash on Delivery / Pay on Inspection', 'UPI / Online at Delivery', 'Direct WhatsApp Confirmation'],
      default: 'Cash on Delivery / Pay on Inspection',
    },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Dispatched', 'Delivered', 'Cancelled'],
      default: 'Pending',
    },
    preferredDeliveryDate: {
      type: String,
      default: 'Earliest Available (Today / Tomorrow)',
    },
    orderNotes: {
      type: String,
      default: '',
    },
    source: {
      type: String,
      default: 'Website Direct Checkout',
    },
  },
  {
    timestamps: true,
  }
);

export const Order = mongoose.model('Order', orderSchema);
