
const express = require('express');

const paymentRoutes = require('./modules/payments/routes/payment.routes');

const app = express();

app.use(express.json());

app.use('/payments', paymentRoutes);

module.exports = app;
