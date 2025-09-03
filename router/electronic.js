const path = require('path')
const express = require('express')
const rootDir = require('../utils/pathUtils')

const electronicRouter = express.Router()

electronicRouter.get('/electronic',(req,res,next)=>{
  console.log('electronic page get',req.url,req.method);
  res.sendFile(path.join(rootDir,'view','electronic.html'))
})

module.exports = electronicRouter;