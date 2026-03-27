import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import bcrypt from 'bcryptjs';

dotenv.config();

import authRoutes from './routes/authRoutes.js';
import contentRoutes from './routes/contentRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import User from './models/User.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// 🔥 UPDATED FUNCTION
const createAdminIfNotExists = async () => {
  try {
    const users = await User.find();

    if (users.length === 0) {
      const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

      await User.create({
        username: process.env.ADMIN_USERNAME,
        password: hashedPassword
      });

      console.log('✅ Admin created (only one allowed)');
    } else {
      console.log('ℹ️ Admin already exists (no new user created)');
    }
  } catch (error) {
    console.error('Admin creation error:', error.message);
  }
};

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/contact', contactRoutes);

// DB connect
mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');

    await createAdminIfNotExists();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => console.log('MongoDB connection error:', err));