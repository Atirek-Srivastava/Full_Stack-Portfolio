import express from 'express';
import Message from '../models/Message.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   POST /api/contact
// @desc    Submit a contact form message
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Please provide all fields' });
    }
    const newMessage = await Message.create({ name, email, message });
    res.status(201).json({ success: true, message: 'Message sent successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/contact
// @desc    Get all messages (admin only)
router.get('/', protect, async (req, res) => {
  try {
    const messages = await Message.find({}).sort('-createdAt');
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/contact/:id
// @desc    Mark message as read (admin only)
router.put('/:id', protect, async (req, res) => {
    try {
        const message = await Message.findById(req.params.id);
        if(message) {
            message.read = true;
            await message.save();
            res.json(message);
        } else {
            res.status(404).json({message: "Message not found"});
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
