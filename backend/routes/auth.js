const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
require('dotenv').config();
const secret = process.env.JWT_SECRET || 'dev_secret';

// register
router.post('/register', async (req,res)=>{
  try{
    const { name, email, password } = req.body;
    if(!name || !email || !password) return res.status(400).json({error:'Missing fields'});
    const exists = await User.findOne({ email });
    if(exists) return res.status(400).json({error:'Email exists'});
    const hash = await bcrypt.hash(password, 10);
    const user = new User({ name, email, passwordHash: hash, balance: 0 });
    await user.save();
    const token = jwt.sign({id:user._id, email:user.email, name:user.name}, secret, {expiresIn:'7d'});
    res.json({token, user: {id:user._id, name:user.name, email:user.email, balance:user.balance}});
  }catch(err){ console.error(err); res.status(500).json({error:'Server error'}) }
});

// login
router.post('/login', async (req,res)=>{
  try{
    const { email, password } = req.body;
    if(!email || !password) return res.status(400).json({error:'Missing fields'});
    const user = await User.findOne({ email });
    if(!user) return res.status(400).json({error:'Invalid credentials'});
    const ok = await bcrypt.compare(password, user.passwordHash || '');
    if(!ok) return res.status(400).json({error:'Invalid credentials'});
    const token = jwt.sign({id:user._id, email:user.email, name:user.name}, secret, {expiresIn:'7d'});
    res.json({token, user: {id:user._id, name:user.name, email:user.email, balance:user.balance}});
  }catch(err){ console.error(err); res.status(500).json({error:'Server error'}) }
});

module.exports = router;
