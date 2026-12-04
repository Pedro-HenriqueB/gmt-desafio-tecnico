require('dotenv').config();

const sequelize = require('./config/database');

const paymentService = require('./modules/payments/services/payment.service');

const testCreatePayment = async () => {
  try {
    const payment = await paymentService.createPayment({
      amount: 39.90,
      currency: 'BRL',
      paymentMethod: 'pix',
      description: 'Test payment',
      idempotencyKey: 'test-payment-001',
      metadata: {
        source: 'integration-test',
      },
    });

    console.log('Payment created successfully:');
    console.log(payment.toJSON());
  } catch (error) {
    console.error('Payment creation failed:', error.message);
  } finally {
    await sequelize.close();
  }
};

testCreatePayment();