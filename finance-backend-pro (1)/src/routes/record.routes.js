
const router = require('express').Router();
const Record = require('../models/Record');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

router.post('/', auth, role('ADMIN'), async (req,res)=>{
  const record = await Record.create({...req.body, userId:req.user.id});
  res.json(record);
});

router.get('/', auth, role('ADMIN','ANALYST'), async (req,res)=>{
  const records = await Record.find();
  res.json(records);
});

module.exports = router;
