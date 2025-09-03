const path = require('path');
const express = require('express');
const rootDir = require('../utils/pathUtils')

const cellRouter = express.Router();

cellRouter.get('/cell',(req,res,next) => {
  console.log('cell Page get',req.url,req.method);
  res.sendFile(path.join(rootDir,'view','cell.html'))
})

module.exports = cellRouter;