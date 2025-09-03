const path = require('path')
const express = require('express')
const rootDir = require('../utils/pathUtils')

const fashionRouter = express.Router()

fashionRouter.get('/fashion',(req,res,next)=>{
  console.log('fashion page get',req.url,req.method);
  res.sendFile(path.join(rootDir,'view','fashion.html'))
})

module.exports = fashionRouter;