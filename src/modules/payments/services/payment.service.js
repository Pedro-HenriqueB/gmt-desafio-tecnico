
const { UniqueConstraintError } = require('sequelize');

const paymentRepository = require('../repositories/payment.repository');
const juntosSeFazProvider = require('../../../integrations/payment-providers/providers/juntos-se-faz.provider');

const PROVIDER = 'juntos-se-faz';

class PaymentService {
  async createPayment(paymentData) {
    const {
      amount,
      currency = 'BRL',
      paymentMethod,
      description,
      idempotencyKey,
      metadata,
    } = paymentData;

    // 1. Check for an existing payment
    if (idempotencyKey) {
      const existingPayment =
        await paymentRepository.findByIdempotencyKey(idempotencyKey);

      if (existingPayment) {
        return existingPayment;
      }
    }

    // 2. Validate provider configuration
    juntosSeFazProvider.assertConfigured();

    // 3. Create the local payment record
    let payment;

    try {
      payment = await paymentRepository.create({
        provider: PROVIDER,
        amount,
        currency,
        paymentMethod,
        description,
        idempotencyKey,
        metadata,
        status: 'pending',
      });
    } catch (error) {
      // Handle concurrent requests with the same idempotency key
      if (
        error instanceof UniqueConstraintError &&
        idempotencyKey
      ) {
        const existingPayment =
          await paymentRepository.findByIdempotencyKey(idempotencyKey);

        if (existingPayment) {
          return existingPayment;
        }
      }

      throw error;
    }

    // 4. Send payment request to the provider
    let providerResponse;

    try {
      providerResponse = await juntosSeFazProvider.createPayment({
        amount: Number(payment.amount),
        currency: payment.currency,
        method: payment.paymentMethod,
        description: payment.description,
        reference: payment.id,
        metadata: payment.metadata,
      });

      if (!providerResponse?.id) {
        throw new Error(
          'Invalid response received from payment provider.'
        );
      }
    } catch (error) {
      // 5. Preserve the local record if the provider fails
      const providerRejected =
        error.response?.status >= 400 &&
        error.response?.status < 500;

      const providerError = error.response?.data?.error;

      const failureReason =
        typeof providerError === 'string'
          ? providerError
          : error.message;

      await paymentRepository.update(payment.id, {
        status: providerRejected ? 'failed' : 'pending',
        failureReason,
      });

      throw error;
    }

    // 6. Map provider status to internal status
    const statusMap = {
      pending: 'pending',
      approved: 'succeeded',
      declined: 'failed',
      failed: 'failed',
      processing: 'processing',
      canceled: 'canceled',
      cancelled: 'canceled',
    };

    const status =
      statusMap[providerResponse.status] || 'pending';

    // 7. Update local payment with provider response
    const updatedPayment = await paymentRepository.update(
      payment.id,
      {
        providerPaymentId: providerResponse.id,
        status,
        providerResponse,
        failureReason:
          status === 'failed'
            ? providerResponse.status
            : null,
        paidAt:
          status === 'succeeded'
            ? new Date()
            : null,
      }
    );

    return updatedPayment;
  }
}

module.exports = new PaymentService();
