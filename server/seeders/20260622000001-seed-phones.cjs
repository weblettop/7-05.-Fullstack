'use strict';

const now = new Date();

const PHONES = [
  {
    brand: 'Samsung',
    model: 'Galaxy S25 FE',
    manufacture_year: 2025,
    ram_size: 8,
    processor: 'Exynos 2500',
    screen_size: 6.7,
    has_nfc: true,
    color: 'red',
    created_at: now,
    updated_at: now,
  },
  {
    brand: 'Samsung',
    model: 'Galaxy A16',
    manufacture_year: 2024,
    ram_size: 4,
    processor: 'Helio G99',
    screen_size: 6.7,
    has_nfc: false,
    color: 'black',
    created_at: now,
    updated_at: now,
  },
  {
    brand: 'Apple',
    model: 'iPhone 16e',
    manufacture_year: 2025,
    ram_size: 8,
    processor: 'Apple A16 Bionic',
    screen_size: 6.1,
    has_nfc: true,
    color: 'black',
    created_at: now,
    updated_at: now,
  },
  {
    brand: 'Xiaomi',
    model: '14 Ultra',
    manufacture_year: 2024,
    ram_size: 16,
    processor: 'Snapdragon 8 Gen 3',
    screen_size: 6.73,
    has_nfc: true,
    color: 'silver',
    created_at: now,
    updated_at: now,
  },
];

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('Phones', PHONES, {});
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Phones', null, {});
  },
};
