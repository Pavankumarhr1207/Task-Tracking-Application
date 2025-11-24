const Task = require('../models/Task');

// GET /api/tasks
exports.getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 }).lean();
    res.json(tasks);
  } catch (err) {
    next(err);
  }
};

// POST /api/tasks
exports.createTask = async (req, res, next) => {
  try {
    const { title, description, assigneeId, dueDate } = req.body;
    if (!title || !title.trim()) return res.status(400).json({ error: 'Title is required' });
    const task = new Task({
      title: title.trim(),
      description: description || '',
      assigneeId: assigneeId || null,
      dueDate: dueDate || null
    });
    const saved = await task.save();
    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
};

// GET /api/tasks/:id
exports.getTask = async (req, res, next) => {
  try {
    const t = await Task.findById(req.params.id).lean();
    if (!t) return res.status(404).json({ error: 'Task not found' });
    res.json(t);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/tasks/:id  (partial updates)
exports.updateTask = async (req, res, next) => {
  try {
    const updates = req.body || {};
    // Validate status if provided
    if (updates.status && !['todo','in-progress','done'].includes(updates.status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const t = await Task.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true }).lean();
    if (!t) return res.status(404).json({ error: 'Task not found' });
    res.json(t);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/tasks/:id
exports.deleteTask = async (req, res, next) => {
  try {
    const t = await Task.findByIdAndDelete(req.params.id);
    if (!t) return res.status(404).json({ error: 'Task not found' });
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
};
