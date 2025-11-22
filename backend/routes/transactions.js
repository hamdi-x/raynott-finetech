const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Transaction = require('../models/Transaction');
const User = require('../models/User');

// get user's transactions
router.get('/', auth, async (req,res)=>{
  try{
    const userId = req.user.id;
    const txs = await Transaction.find({ userId }).sort({ date: -1 }).lean();
    const user = await User.findById(userId).lean();
    res.json({ transactions: txs, balance: user?.balance || 0 });
  }catch(err){ console.error(err); res.status(500).json({error:'Server error'}) }
});

// create transaction
router.post('/', auth, async (req,res)=>{
  try{
    const { type, amount, desc } = req.body;
    const userId = req.user.id;
    if(!['credit','debit'].includes(type)) return res.status(400).json({error:'Invalid type'});
    if(typeof amount !== 'number' || amount <= 0) return res.status(400).json({error:'Invalid amount'});
    const user = await User.findById(userId);
    if(!user) return res.status(404).json({error:'User not found'});
    if(type==='debit' && user.balance < amount) return res.status(400).json({error:'Insufficient balance'});
    const tx = new Transaction({ userId, type, amount, desc });
    await tx.save();
    user.balance = type === 'credit' ? user.balance + amount : user.balance - amount;
    await user.save();
    res.json({ tx, balance: user.balance });
  }catch(err){ console.error(err); res.status(500).json({error:'Server error'}) }
});

module.exports = router;
