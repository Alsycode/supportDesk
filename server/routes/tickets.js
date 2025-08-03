const express = require('express');
const router = express.Router();
const Ticket = require('../models/Tickets');
const { auth, restrictTo } = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
  const { issue } = req.body;
  try {
    const ticket = new Ticket({ userId: req.user.id, issue });
    await ticket.save();
    res.status(201).json(ticket);
  } catch (error) {
    res.status(500).json({ error: 'Ticket creation failed' });
  }
});

router.get('/', auth, async (req, res) => {
  const { status } = req.query;
  try {
    const query = req.user.role === 'admin' ? {} : { userId: req.user.id };
    if (status) query.status = status;
    const tickets = await Ticket.find(query).populate('userId', 'name');
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tickets' });
  }
});

router.get('/stats', auth, restrictTo('admin'), async (req, res) => {
  try {
    const stats = await Ticket.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id).populate('userId', 'name');
    if (!ticket || (ticket.userId._id.toString() !== req.user.id && req.user.role !== 'admin' && req.user.role !== 'support')) {
      return res.status(403).json({ error: 'Access denied' });
    }
    res.json(ticket);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch ticket' });
  }
});

router.put('/:id', auth, async (req, res) => {
  const { status } = req.body;
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket || (ticket.userId.toString() !== req.user.id && req.user.role !== 'support' && req.user.role !== 'admin')) {
      return res.status(403).json({ error: 'Access denied' });
    }
    ticket.status = status;
    await ticket.save();
    res.json(ticket);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update ticket' });
  }
});

router.post('/:id/messages', auth, async (req, res) => {
  const { text } = req.body;
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket || (ticket.userId.toString() !== req.user.id && req.user.role !== 'support' && req.user.role !== 'admin')) {
      return res.status(403).json({ error: 'Access denied' });
    }
    ticket.messages.push({ senderId: req.user.id, senderName: req.user.name, text });
    await ticket.save();
    req.io.to(req.params.id).emit('newMessage', { senderId: req.user.id, senderName: req.user.name, text, timestamp: new Date() });
    res.status(201).json({ message: 'Message sent' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send message' });
  }
});

module.exports = router;