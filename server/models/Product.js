import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    hindiName: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ['Live Birds', 'Farm Fresh Eggs', 'Fresh Meat', 'Breeding & Farming'],
      default: 'Live Birds',
    },
    price: {
      type: Number,
      required: true,
    },
    unit: {
      type: String,
      required: true,
      default: 'per bird',
    },
    shortDesc: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    benefits: [String],
    nutrition: {
      protein: String,
      fat: String,
      cholesterol: String,
      iron: String,
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    rating: {
      type: Number,
      default: 4.9,
    },
    reviewCount: {
      type: Number,
      default: 28,
    },
    badge: {
      type: String,
      default: '',
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export const Product = mongoose.model('Product', productSchema);
