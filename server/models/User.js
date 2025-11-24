const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // id used by frontend (e.g. 'u1')
  name: { type: String, required: true },
  email: { type: String, required: true }
});

module.exports = mongoose.model('User', UserSchema);
