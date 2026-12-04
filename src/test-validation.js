
const {
  createPaymentSchema,
} = require('./modules/payments/schemas/payment.schema');

const paymentData = {
  amount: 39.90,
  paymentMethod: 'pix',
  description: 'Test payment',
  idempotencyKey: 'test-payment-001',
  metadata: {
    source: 'integration-test',
  },
};

const result = createPaymentSchema.safeParse(paymentData);

if (!result.success) {
  console.log('Validation failed:');
  console.log(result.error.issues);
} else {
  console.log('Validation successful:');
  console.log(result.data);
}
