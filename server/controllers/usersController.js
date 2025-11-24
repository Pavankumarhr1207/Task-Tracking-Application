const User = require('../models/User');

// For demo we support listing users and seeding users
exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find().lean();
    res.json(users);
  } catch (err) {
    next(err);
  }
};

// create user (optional)
exports.createUser = async (req, res, next) => {
  try {
    const { id, name, email } = req.body;
    if (!id || !name || !email) return res.status(400).json({ error: 'id, name and email are required' });
    const user = new User({ id, name, email });
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
};
