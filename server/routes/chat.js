const express = require('express');
const Message = require('../models/Message');

const router = express.Router();

// Get messages (used for initial fetch or polling fallback)
router.get('/messages', async (req, res) => {
  try {
    const { code, since } = req.query;

    let query = {};
    if (since) {
      query.timestamp = { $gt: new Date(since) };
    }

    const messages = await Message.find({
      readBy: { $ne: code },
      ...query,
    }).sort({ timestamp: 1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;