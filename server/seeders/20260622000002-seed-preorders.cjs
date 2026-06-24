'use strict';

module.exports = {
  async up(queryInterface) {
    const phones = await queryInterface.sequelize.query(
      'SELECT id FROM "Phones" ORDER BY id ASC',
      { type: queryInterface.sequelize.QueryTypes.SELECT },
    );

    if (phones.length === 0) return;

    const now = new Date();

    const day = (offsetDays) => {
      const d = new Date(now);
      d.setDate(d.getDate() - offsetDays);
      return d;
    };

    const preorders = phones.flatMap((phone, i) => [
      {
        phone_id: phone.id,
        order_date: day(i * 3),
        status: 'pending',
        quantity: i + 1,
        customer_phone: `+38050${String(i + 1).padStart(7, '0')}`,
        created_at: now,
        updated_at: now,
      },
      {
        phone_id: phone.id,
        order_date: day(i * 3 + 1),
        status: 'confirmed',
        quantity: 1,
        customer_phone: `+38067${String(i + 1).padStart(7, '0')}`,
        created_at: now,
        updated_at: now,
      },
    ]);

    await queryInterface.bulkInsert('Preorders', preorders, {});
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Preorders', null, {});
  },
};
