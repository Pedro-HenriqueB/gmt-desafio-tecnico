
const Payment = require('../models/payment.model');

class PaymentRepository {
  async create(paymentData) {
    return Payment.create(paymentData);
  }

  async findById(id) {
    return Payment.findByPk(id);
  }

  async findByIdempotencyKey(idempotencyKey) {
    return Payment.findOne({
      where: { idempotencyKey },
    });
  }

  async findByProviderPaymentId(provider, providerPaymentId) {
    return Payment.findOne({
      where: {
        provider,
        providerPaymentId,
      },
    });
  }

  async update(id, paymentData) {
    const payment = await this.findById(id);

    if (!payment) {
      return null;
    }

    return payment.update(paymentData);
  }

  async delete(id) {
    const payment = await this.findById(id);

    if (!payment) {
      return false;
    }

    await payment.destroy();

    return true;
  }
}

module.exports = new PaymentRepository();
