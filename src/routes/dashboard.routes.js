
const router = require('express').Router();
const Record = require('../models/Record');
const auth = require('../middleware/auth');

router.get('/summary', auth, async (req,res)=>{
  const income = await Record.aggregate([{ $match:{type:'INCOME'}},{ $group:{_id:null,total:{$sum:'$amount'}}}]);
  const expense = await Record.aggregate([{ $match:{type:'EXPENSE'}},{ $group:{_id:null,total:{$sum:'$amount'}}}]);

  res.json({
    totalIncome: income[0]?.total || 0,
    totalExpense: expense[0]?.total || 0,
    net: (income[0]?.total||0) - (expense[0]?.total||0)
  });
});

module.exports = router;
