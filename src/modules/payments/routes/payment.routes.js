
const express = require('express');

const paymentController = require('../controllers/payment.controller');
const validate = require('../../../middlewares/validate');
const { createPaymentSchema } = require('../schemas/payment.schema');

const router = express.Router();

router.post(
  '/',
  validate(createPaymentSchema),
  paymentController.createPayment
);

module.exports = router;
