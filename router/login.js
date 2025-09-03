const path = require('path');
const express = require('express');
const rootDir = require('../utils/pathUtils')

const loginRouter = express.Router();

loginRouter.get('/login',(req,res,next) => {
  console.log('login Page get',req.url,req.method);
  res.sendFile(path.join(rootDir,'view','login.html'))
})

module.exports = loginRouter;