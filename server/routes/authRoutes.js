import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @route   POST /api/auth/login
// @desc    Auth admin & get token
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user._id,
        username: user.username,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid username or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/auth/setup
// @desc    Initial admin creation (disable this after first run)
router.post('/setup', async (req, res) => {
  try {
    const userExists = await User.findOne({ username: 'admin' });
    if (userExists) {
      return res.status(400).json({ message: 'Admin already exists' });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    const user = await User.create({
      username: 'admin',
      password: hashedPassword
    });
    res.status(201).json({ message: 'Admin created successfully (admin/admin123)' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
