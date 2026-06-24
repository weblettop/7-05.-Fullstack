"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("Phones", "color", {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: "black",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("Phones", "color");
  },
};