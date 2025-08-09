const express = require('express');
const Message = require('../models/Message');
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { chatId, sender, text } = req.body;
    if (!chatId || !sender || !text) {
      return res.status(400).json({ message: "chatId, sender and text are required" });
    }
    const message = await Message.create({ chatId, sender, text });
    res.status(201).json(message);
  } catch (err) {
    console.error("Message POST error:", err);
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

router.get('/:chatId', async (req, res) => {
  try {
    const messages = await Message.find({ chatId: req.params.chatId });
    res.json(messages);
  } catch (err) {
    console.error("Message GET error:", err);
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

module.exports = router;
