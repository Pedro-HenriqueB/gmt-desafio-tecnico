
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Payment = sequelize.define(
    'Payment',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

      provider: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },

      providerPaymentId: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },

      amount: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
        validate: {
          min: 0.01,
        },
      },

      currency: {
        type: DataTypes.STRING(3),
        allowNull: false,
        defaultValue: 'BRL',
      },

      status: {
        type: DataTypes.ENUM(
          'pending',
          'processing',
          'succeeded',
          'failed',
          'canceled'
        ),
        allowNull: false,
        defaultValue: 'pending',
      },

      paymentMethod: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },

      description: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },

      paymentUrl: {
        type: DataTypes.TEXT,
        allowNull: true,
      },

      idempotencyKey: {
        type: DataTypes.STRING(255),
        allowNull: true,
        unique: true,
      },

      providerResponse: {
        type: DataTypes.JSONB,
        allowNull: true,
      },

      metadata: {
        type: DataTypes.JSONB,
        allowNull: true,
      },

      failureReason: {
        type: DataTypes.TEXT,
        allowNull: true,
      },

      paidAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },

      expiresAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      tableName: 'payments',
      timestamps: true,
      underscored: true,

      indexes: [
        {
          unique: true,
          fields: ['provider', 'provider_payment_id'],
        },
        {
          fields: ['status'],
        },
        {
          fields: ['created_at'],
        },
      ],
    }
  );

  return Payment;
};
