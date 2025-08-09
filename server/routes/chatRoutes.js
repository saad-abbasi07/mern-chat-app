const express = require('express');
const Chat = require('../models/Chat');
const router = express.Router();

router.post('/', async (req, res) => {
  const { senderId, receiverId } = req.body;

  let chat = await Chat.findOne({
    members: { $all: [senderId, receiverId] }
  });

  if (!chat) {
    chat = await Chat.create({ members: [senderId, receiverId] });
  }

  res.json(chat);
});

router.get('/:userId', async (req, res) => {
  const chats = await Chat.find({ members: req.params.userId })
                          .populate('members', 'username');
  res.json(chats);
});

module.exports = router;
