
const axios = require('axios');

const BASE_URL =
  process.env.JUNTOS_SE_FAZ_BASE_URL;

class JuntosSeFazProvider {
  assertConfigured() {
    if (!process.env.JUNTOS_SE_FAZ_API_TOKEN) {
      throw new Error('Juntos Se Faz API token is not configured.');
    }
  }

  async createPayment(paymentData) {
    this.assertConfigured();

    const response = await axios.post(
      `${BASE_URL}/payments`,
      paymentData,
      {
        headers: {
          Authorization: `Bearer ${process.env.JUNTOS_SE_FAZ_API_TOKEN}`,
          'Content-Type': 'application/json',
        },
        timeout: 15000,
      }
    );

    return response.data;
  }
}

module.exports = new JuntosSeFazProvider();
