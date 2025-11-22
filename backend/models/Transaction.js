const mongoose = require('mongoose');

const TxSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['credit','debit'], required: true },
  amount: { type: Number, required: true },
  desc: { type: String, default: '' },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Transaction', TxSchema);
