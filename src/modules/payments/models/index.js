const sequelize = require('../config/database');

const Payment = require('../modules/payments/models/payment.model')(
  sequelize
);

module.exports = {
  sequelize,
  Payment,
};