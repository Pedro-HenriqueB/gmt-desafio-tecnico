
const sequelize = require('./database');

const connectDatabase = async () => {
  try {
    await sequelize.authenticate();

    console.log('Database connection established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error.message);
    throw error;
  }
};

module.exports = connectDatabase;
