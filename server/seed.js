/*
  Seed script: creates sample users and a few tasks
  Run: npm run seed
*/
require('dotenv').config();
const connectDB = require('./config/db');
const Task = require('./models/Task');
const User = require('./models/User');

const users = [
  { id: 'u1', name: 'Asha', email: 'asha@example.com' },
  { id: 'u2', name: 'Vikram', email: 'vikram@example.com' },
  { id: 'u3', name: 'Pavan', email: 'pavan@example.com' }
];

const tasks = [
  { title: 'Design homepage', description: 'Create a responsive homepage', assigneeId: 'u1', status: 'in-progress' },
  { title: 'Fix login bug', description: 'Error in OAuth flow', assigneeId: 'u2', status: 'todo' },
  { title: 'Write unit tests', description: 'Add tests for utils', assigneeId: null, status: 'todo' }
];

(async () => {
  await connectDB();
  await User.deleteMany({});
  await Task.deleteMany({});
  await User.insertMany(users);
  await Task.insertMany(tasks);
  console.log('Seed data inserted');
  process.exit(0);
})();
