
const { z } = require('zod');

const createPaymentSchema = z.object({
  amount: z
    .number()
    .finite()
    .positive()
    .max(9999999999.99)
    .refine(
      (value) => Number.isInteger(value * 100),
      'Amount must have a maximum of two decimal places.'
    ),

  currency: z
    .string()
    .trim()
    .length(3)
    .toUpperCase()
    .default('BRL'),

  paymentMethod: z
    .string()
    .trim()
    .min(1)
    .max(50),

  description: z
    .string()
    .trim()
    .max(255)
    .optional(),

  idempotencyKey: z
    .string()
    .trim()
    .min(1)
    .max(255)
    .optional(),

  metadata: z
    .record(z.unknown())
    .optional(),
});

module.exports = {
  createPaymentSchema,
};
