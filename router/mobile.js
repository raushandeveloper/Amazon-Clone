const path = require('path');
const express = require('express');
const rootDir = require('../utils/pathUtils')

const mobileRouter = express.Router();

mobileRouter.get('/mobile',(req,res,next) => {
  console.log('mobile Page get',req.url,req.method);
  res.sendFile(path.join(rootDir,'view','mobile.html'))
})

module.exports = mobileRouter;