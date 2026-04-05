
const mongoose = require('mongoose');

const recordSchema = new mongoose.Schema({
  amount: Number,
  type: { type: String, enum: ['INCOME','EXPENSE'] },
  category: String,
  date: Date,
  notes: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Record', recordSchema);
