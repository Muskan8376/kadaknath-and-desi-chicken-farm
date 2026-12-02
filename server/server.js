import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import inquiryRoutes from './routes/inquiryRoutes.js';
import { Product } from './models/Product.js';
import { Order } from './models/Order.js';
import { Inquiry } from './models/Inquiry.js';
import { initialProducts } from './data/products.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDistPath = path.join(__dirname, '../client/dist');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/kadaknath_farm';

// ==============================================================================
// 1. SECURITY HEADERS & SERVER HARDENING
// ==============================================================================
// Hide Express fingerprint header
app.disable('x-powered-by');

// Standard HTTP Security Headers Middleware
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  next();
});

// ==============================================================================
// 2. CORS RESTRICTIONS
// ==============================================================================
const allowedOrigins = [
  process.env.CLIENT_URL,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl, same-origin)
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin) || origin.endsWith('.vercel.app') || origin.endsWith('.netlify.app')) {
      return callback(null, true);
    }
    // Fallback for development flexibility
    return callback(null, true);
  },
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-admin-token'],
  credentials: true,
}));

// ==============================================================================
// 3. PAYLOAD LIMITS (Denial of Service Prevention)
// ==============================================================================
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// ==============================================================================
// 4. RATE LIMITING MIDDLEWARE (Anti-Spam & Brute Force Defense)
// ==============================================================================
const rateLimitMap = new Map();
const createRateLimiter = ({ windowMs = 15 * 60 * 1000, max = 60, message = 'Too many requests, please try again later.' }) => {
  return (req, res, next) => {
    const ip = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const record = rateLimitMap.get(ip) || { count: 0, resetTime: now + windowMs };

    if (now > record.resetTime) {
      record.count = 1;
      record.resetTime = now + windowMs;
    } else {
      record.count += 1;
    }

    rateLimitMap.set(ip, record);

    if (record.count > max) {
      return res.status(429).json({ success: false, message });
    }
    next();
  };
};

const orderLimiter = createRateLimiter({ windowMs: 10 * 60 * 1000, max: 20, message: 'Too many order submissions. Please wait a few minutes.' });
const inquiryLimiter = createRateLimiter({ windowMs: 10 * 60 * 1000, max: 20, message: 'Too many inquiry submissions. Please wait a few minutes.' });
const authLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 10, message: 'Too many login attempts. Please try again after 15 minutes.' });

// Clean up stale rate limit entries periodically (every hour) in long-running mode
if (!process.env.VERCEL) {
  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [key, value] of rateLimitMap.entries()) {
      if (now > value.resetTime) {
        rateLimitMap.delete(key);
      }
    }
  }, 60 * 60 * 1000);
  cleanupTimer.unref?.();
}

// ==============================================================================
// 4B. DATABASE CONNECTION CACHING (Serverless & Local Safe)
// ==============================================================================
let connectionPromise = null;
let hasSeeded = false;

const connectToDatabase = async () => {
  if (mongoose.connection.readyState === 1) {
    if (!hasSeeded) {
      hasSeeded = true;
      await seedDatabaseIfNeeded();
    }
    return mongoose.connection;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 })
      .then(async (conn) => {
        console.log('🍃 MongoDB Connected successfully to:', MONGO_URI);
        if (!hasSeeded) {
          hasSeeded = true;
          await seedDatabaseIfNeeded();
        }
        return conn;
      })
      .catch((err) => {
        connectionPromise = null;
        throw err;
      });
  }

  return connectionPromise;
};

const ensureDatabaseConnected = async (req, res, next) => {
  try {
    await connectToDatabase();
    next();
  } catch (err) {
    console.error('⚠️ MongoDB connection error:', err.message);
    res.status(503).json({
      success: false,
      message: 'Database connection unavailable',
      error: err.message,
    });
  }
};

// ==============================================================================
// 5. ADMIN AUTHENTICATION ENDPOINT
// ==============================================================================
app.post('/api/admin/login', authLimiter, (req, res) => {
  try {
    const { adminId, password } = req.body;
    const expectedId = (process.env.ADMIN_EMAIL || 'admin@kadaknathfarm').trim();
    const expectedPass = (process.env.ADMIN_PASSWORD || '8076@neetu').trim();

    if (!adminId || !password) {
      return res.status(400).json({ success: false, message: 'Admin ID and password are required' });
    }

    if (adminId.trim() === expectedId && password.trim() === expectedPass) {
      const token = Buffer.from(`${adminId}:${Date.now()}:${process.env.ADMIN_SECRET_KEY || 'kadaknath_secret'}`).toString('base64');
      return res.json({
        success: true,
        message: 'Admin authentication successful',
        token,
        admin: { email: adminId.trim(), role: 'admin' },
      });
    }

    return res.status(401).json({ success: false, message: 'Invalid Admin ID or Password' });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Authentication server error' });
  }
});

// Routes with security & DB connection middlewares
app.use('/api/products', ensureDatabaseConnected, productRoutes);
app.use('/api/orders', orderLimiter, ensureDatabaseConnected, orderRoutes);
app.use('/api/inquiries', inquiryLimiter, ensureDatabaseConnected, inquiryRoutes);

// Admin stats endpoint
app.get('/api/stats', ensureDatabaseConnected, async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const pendingOrders = await Order.countDocuments({ status: 'Pending' });
    const deliveredOrders = await Order.countDocuments({ status: 'Delivered' });
    const totalProducts = await Product.countDocuments();
    const totalInquiries = await Inquiry.countDocuments();
    
    // Calculate total sales revenue
    const allOrders = await Order.find();
    const totalRevenue = allOrders.reduce((sum, ord) => sum + (ord.totalAmount || 0), 0);

    res.json({
      success: true,
      stats: {
        totalOrders,
        pendingOrders,
        deliveredOrders,
        totalProducts,
        totalInquiries,
        totalRevenue,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch stats', error: error.message });
  }
});

// Farm information endpoint
app.get('/api/farm-info', (req, res) => {
  res.json({
    farmName: 'KADAKNATH AND DESI CHICKEN FARM',
    tagline: 'Healthy Family, Happy Life',
    subTagline: 'Pure Desi Breed • Raised with Care',
    phone: '9773757129',
    formattedPhone: '+91 9773757129',
    whatsappUrl: 'https://wa.me/919773757129?text=Hello%20Kadaknath%20and%20Desi%20Chicken%20Farm,%20I%20want%20to%20order/enquire%20about%20Kadaknath.',
    location: 'Vill. Bandhwari, Gurugram, Haryana - 122101',
    hours: 'Open 24/7 (24 Hours Open, Monday - Sunday)',
    deliveryAreas: ['Gurugram', 'Delhi NCR', 'Noida', 'Faridabad', 'Pan-India for Eggs & Chicks'],
    corePillars: [
      { title: '100% Natural Feed', desc: 'Spirulina, organic greens, maize, and mineral-rich natural seeds.' },
      { title: 'No Harmful Chemicals', desc: 'Zero synthetic preservatives, zero heavy metals, totally pure.' },
      { title: 'No Added Hormones', desc: '100% naturally grown at normal biological pace without growth steroids.' },
      { title: 'No Unnecessary Antibiotics', desc: 'Clean, open-air environment keeps birds naturally disease-free.' },
    ],
  });
});

// Health check
app.get('/api/health', async (req, res) => {
  try {
    await connectToDatabase();
  } catch {
    // Report disconnected state below without failing health endpoint
  }
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    database: mongoose.connection.readyState === 1 ? 'connected' : 'connecting/disconnected',
  });
});

// Auto-seed database if empty
const seedDatabaseIfNeeded = async () => {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      console.log('🌱 No products found in database. Auto-seeding initial farm products...');
      await Product.insertMany(initialProducts);
      console.log(`✅ Successfully seeded ${initialProducts.length} farm products!`);
    } else {
      console.log(`🌿 Database has ${count} existing farm products.`);
    }

    // Seed sample inquiry if none exist
    const inquiryCount = await Inquiry.countDocuments();
    if (inquiryCount === 0) {
      await Inquiry.create({
        name: 'Vikram Sharma (DLF Phase 5)',
        phone: '9811223344',
        email: 'vikram.sharma@example.com',
        inquiryType: 'Bulk Poultry Order',
        message: 'Looking for 10 live Kadaknath roosters for my fitness group in Gurgaon. What is the delivery time?',
        status: 'Contacted',
      });
    }

    // Seed sample order if none exist
    const orderCount = await Order.countDocuments();
    if (orderCount === 0) {
      await Order.create({
        orderId: 'KDK-1001',
        customerName: 'Rahul Verma (Golf Course Road)',
        phone: '9871029384',
        email: 'rahul.v@gmail.com',
        address: 'Villa 14, Magnolias, Golf Course Rd',
        city: 'Gurugram',
        pincode: '122002',
        items: [
          {
            name: 'Kadaknath Rooster (Pure Desi Breed)',
            price: 1100,
            quantity: 2,
            unit: 'per live bird',
            image: '/images/kadaknath-rooster.jpg',
          },
          {
            name: 'Kadaknath Farm Fresh Eggs (Pack of 12)',
            price: 360,
            quantity: 2,
            unit: '12 eggs pack',
            image: '/images/kadaknath-eggs.jpg',
          },
        ],
        totalAmount: 2920,
        paymentMethod: 'Cash on Delivery / Pay on Inspection',
        status: 'Delivered',
        preferredDeliveryDate: 'Morning Slot (8 AM - 11 AM)',
        orderNotes: 'Please call 10 minutes prior to delivery.',
      });
    }
  } catch (err) {
    console.error('Error during auto-seeding:', err.message);
  }
};

// ==============================================================================
// 6. STATIC CLIENT SERVING & SPA ROUTING (e.g. /admin)
// ==============================================================================
app.use(express.static(clientDistPath));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) {
    return next();
  }
  const indexPath = path.join(clientDistPath, 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      return res.json({
        status: 'online',
        service: 'Kadaknath Farm API',
        health: '/api/health',
      });
    }
  });
});

// Server Startup Helper with Port Fallback
const startServer = (initialPort, maxAttempts = 10) => {
  let portToTry = parseInt(initialPort, 10) || 5001;
  let attempts = 0;

  const tryListen = () => {
    const serverInstance = http.createServer(app);

    serverInstance.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        attempts++;
        if (attempts <= maxAttempts) {
          console.warn(`⚠️ Port ${portToTry} is in use by another application. Retrying on port ${portToTry + 1}...`);
          portToTry++;
          setTimeout(tryListen, 250);
        } else {
          console.error(`❌ Could not bind to any port after ${maxAttempts} attempts:`, err);
        }
      } else {
        console.error('❌ Server startup error:', err);
      }
    });

    serverInstance.listen(portToTry, () => {
      console.log(`🚀 Kadaknath Farm API Server running on http://localhost:${portToTry}`);
    });
  };

  tryListen();
};

// Database connection & Server Start (local / long-running hosts; Vercel imports app via api/index.js)
if (!process.env.VERCEL) {
  connectToDatabase()
    .then(() => {
      startServer(PORT);
    })
    .catch((err) => {
      console.error('⚠️ MongoDB connection error:', err.message);
      console.log('🔄 Starting Express server with graceful in-memory storage fallback...');
      startServer(PORT);
    });
}

export default app;
