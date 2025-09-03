const path = require('path');
const express = require('express');
const rootDir = require('../utils/pathUtils')

const AdityawebRouter = express.Router();

AdityawebRouter.get('/Adityaweb',(req,res,next) => {
  console.log('Adityaweb Page get',req.url,req.method);
  res.sendFile(path.join(rootDir,'view','Aditya_web.html'))
})

module.exports = AdityawebRouter;