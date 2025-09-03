const path = require('path')
const express = require('express')
const rootDir = require('../utils/pathUtils')

const homeRouter = express.Router()

homeRouter.get('/CSE',(req,res,next)=>{
  console.log('home page get',req.url,req.method);
  res.sendFile(path.join(rootDir,'view','home.html'))
})

module.exports = homeRouter;