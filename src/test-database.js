require('dotenv').config();

const connectDatabase = require('./config/database-connection');
const Payment = require('./modules/payments/models/payment.model');
console.log(Payment);
const testDatabase = async () => {
  try {
    await connectDatabase();

    const payments = await Payment.findAll();

    console.log('Payments retrieved:', payments.length);
  } catch (error) {
    console.error(error);
  } finally {
    await Payment.sequelize.close();
  }
};

testDatabase();