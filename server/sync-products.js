import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Product } from './models/Product.js';
import { initialProducts } from './data/products.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/kadaknath_farm';

async function syncProducts() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB.');

    for (const p of initialProducts) {
      await Product.findOneAndUpdate(
        { name: p.name },
        { $set: p },
        { upsert: true, new: true }
      );
      console.log(`Synced product: ${p.name}`);
    }

    const all = await Product.find({}, 'name price category');
    console.log(`Total products in database: ${all.length}`);
    console.log(all);

    await mongoose.disconnect();
    console.log('Done.');
    process.exit(0);
  } catch (err) {
    console.error('Error syncing products:', err);
    process.exit(1);
  }
}

syncProducts();

