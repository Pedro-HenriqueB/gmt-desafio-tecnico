
const paymentService = require('../services/payment.service');

class PaymentController {
  async createPayment(req, res, next) {
    try {
      const payment = await paymentService.createPayment(req.body);

      return res.status(201).json({
        message: 'Payment created successfully.',
        payment,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new PaymentController();
