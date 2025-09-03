const path = require('path');
const express = require('express');
const rootDir = require('../utils/pathUtils')

const Amazon_payRouter = express.Router();

Amazon_payRouter.get('/Amazon_pay',(req,res,next) => {
  console.log('Amazon_pay Page get',req.url,req.method);
  res.sendFile(path.join(rootDir,'view','Amazon_pay.html'))
})

module.exports = Amazon_payRouter;