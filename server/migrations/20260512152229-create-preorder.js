'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Preorders', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },

      order_date: {
        allowNull: false,
        type: Sequelize.DATE,
      },

      status: {
        allowNull: false,
        type: Sequelize.ENUM('pending', 'confirmed', 'done'),
        defaultValue: 'pending',
      },

      quantity: {
        allowNull: false,
        type: Sequelize.INTEGER,
      },

      customer_phone: {
        allowNull: false,
        type: Sequelize.STRING,
      },

      phone_id: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: {
          model: 'Phones',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },

      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
      },

      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('Preorders');
  },
};
