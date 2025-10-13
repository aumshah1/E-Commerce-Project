const Order = require('../models/Order');
const Product = require('../models/Product');

exports.create = async (req, res) => {
  try {
    const { customerEmail = '', items, address } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'items are required' });
    }
    // Verify stock and decrement atomically
    for (const it of items) {
      const qty = Number(it.qty || 0);
      if (!it.productId || qty <= 0) return res.status(400).json({ message: 'Invalid item' });
      const updated = await Product.updateOne({ _id: it.productId, stock: { $gte: qty } }, { $inc: { stock: -qty } });
      if (updated.matchedCount === 0 || updated.modifiedCount === 0) {
        return res.status(400).json({ message: `Insufficient stock for ${it.name || 'item'}` });
      }
    }
    const amount = items.reduce((s, it) => s + Number(it.price) * Number(it.qty), 0);
    const order = await Order.create({ customerEmail, items, address, amount, status: 'pending', type: 'retail' });
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.mine = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ message: 'email query required' });
    const orders = await Order.find({ customerEmail: email }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.all = async (req, res) => {
  try {
    const { status, from, to, min, max } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (from || to) {
      filter.createdAt = {};
      if (from) filter.createdAt.$gte = new Date(from);
      if (to) filter.createdAt.$lte = new Date(to);
    }
    if (min != null || max != null) {
      filter.amount = {};
      if (min != null) filter.amount.$gte = Number(min);
      if (max != null) filter.amount.$lte = Number(max);
    }
    const orders = await Order.find(filter).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!['pending', 'shipped', 'out_for_delivery', 'delivered', 'cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }
    const order = await Order.findById(id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    order.status = status;
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

