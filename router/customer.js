const path = require('path')
const express = require('express');
const rootDir = require('../utils/pathUtils')

const customerRoute = express.Router()

customerRoute.get('/customer',(req,res,next)=>{
  console.log('customer page get',req.url,req.method);
  res.sendFile(path.join(rootDir,'view','customer.html'))
})

module.exports = customerRoute;