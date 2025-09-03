const path = require('path');
const express = require('express');
const app = express();
const bodyParser = require('body-parser');

app.use(bodyParser.urlencoded({ extended: false }));

// Serve static files from "view" folder
app.use(express.static(path.join(__dirname, 'view')));

// Routers
const mainRoute = require('./router/main');
const mobileRouter = require('./router/mobile');
const loginRoute = require('./router/login');
const homeRoute = require('./router/home');
const fashionRouter = require('./router/fashion');
const electronicRoute = require('./router/electronic');
const customerRouter = require('./router/customer');
const cellRouter = require('./router/cell');
const AdityawebRouter = require('./router/Adityaweb');
const Amazon_payRouter = require('./router/Amazon_pay');

app.use(mainRoute);
app.use(mobileRouter);
app.use(loginRoute);
app.use(homeRoute);
app.use(fashionRouter);
app.use(electronicRoute);
app.use(customerRouter);
app.use(cellRouter);
app.use(AdityawebRouter)
app.use(Amazon_payRouter)

// Default route for index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'view', 'index.html'));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
