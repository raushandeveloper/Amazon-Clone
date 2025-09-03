const path = require('path')
const express = require('express');
const rootDir = require('../utils/pathUtils') 

const mainRoute = express.Router(); 

mainRoute.get('/',(req,res,next) =>{
  console.log('main Page get',req.url,req.method);
  res.sendFile(path.join(rootDir,'view','index.html'))
})

// for css style (path of css file)
mainRoute.use(express.static(path.join(rootDir,'public')))

module.exports = mainRoute;