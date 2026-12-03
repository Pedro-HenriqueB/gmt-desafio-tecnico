'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('payments', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },

      provider: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      provider_payment_id: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },

      amount: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false,
      },

      currency: {
        type: Sequelize.STRING(3),
        allowNull: false,
        defaultValue: 'BRL',
      },

      status: {
        type: Sequelize.ENUM(
          'pending',
          'processing',
          'succeeded',
          'failed',
          'canceled'
        ),
        allowNull: false,
        defaultValue: 'pending',
      },

      payment_method: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },

      description: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },

      payment_url: {
        type: Sequelize.TEXT,
        allowNull: true,
      },

      idempotency_key: {
        type: Sequelize.STRING(255),
        allowNull: true,
        unique: true,
      },

      provider_response: {
        type: Sequelize.JSONB,
        allowNull: true,
      },

      metadata: {
        type: Sequelize.JSONB,
        allowNull: true,
      },

      failure_reason: {
        type: Sequelize.TEXT,
        allowNull: true,
      },

      paid_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },

      expires_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },

      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });

    await queryInterface.addIndex('payments', {
      unique: true,
      fields: ['provider', 'provider_payment_id'],
      name: 'payments_provider_payment_id_unique',
    });

    await queryInterface.addIndex('payments', ['status'], {
      name: 'payments_status_idx',
    });

    await queryInterface.addIndex('payments', ['created_at'], {
      name: 'payments_created_at_idx',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('payments');

    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_payments_status";'
    );
  },
};
