const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  assigneeId: { type: String, default: null }, // stores user id (string) or null (unassigned)
  status: { type: String, enum: ['todo','in-progress','done'], default: 'todo' },
  dueDate: { type: Date, default: null },
  createdAt: { type: Date, default: Date.now }
});

// Use _id as _id; frontend expects objects with _id
module.exports = mongoose.model('Task', TaskSchema);
