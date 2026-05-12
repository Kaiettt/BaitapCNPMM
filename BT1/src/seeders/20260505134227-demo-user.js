'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Note: Use 'Users' (lowercase) to match your migration definition
    return queryInterface.bulkInsert('Users', [
      {
        email: 'admin@gmail.com',
        password: '$2y$10$LIeCxFPHlYnQ7M6ODzDsj.n8GPkHFaZfWXQ6.BFXpF1TzUsngQ.pa',
        firstName: 'Kiet',
        lastName: 'Nguyen',
        address: 'Ho Chi Minh City',
        phoneNumber: '0123456789',
        gender: true,
        roleId: 'ADMIN',
        positionId: 'DEV',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        email: 'user1@gmail.com',
        password: '$2y$10$LIeCxFPHlYnQ7M6ODzDsj.n8GPkHFaZfWXQ6.BFXpF1TzUsngQ.pa',
        firstName: 'Minh',
        lastName: 'Tran',
        address: 'Ha Noi',
        phoneNumber: '0987654321',
        gender: false,
        roleId: 'USER',
        positionId: 'STAFF',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        email: 'user2@gmail.com',
        password: '$2y$10$LIeCxFPHlYnQ7M6ODzDsj.n8GPkHFaZfWXQ6.BFXpF1TzUsngQ.pa',
        firstName: 'An',
        lastName: 'Le',
        address: 'Da Nang',
        phoneNumber: '0912345678',
        gender: true,
        roleId: 'USER',
        positionId: 'NONE',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        email: 'user3@gmail.com',
        password: '$2y$10$LIeCxFPHlYnQ7M6ODzDsj.n8GPkHFaZfWXQ6.BFXpF1TzUsngQ.pa',
        firstName: 'Hoa',
        lastName: 'Pham',
        address: 'Can Tho',
        phoneNumber: '0909090909',
        gender: false,
        roleId: 'USER',
        positionId: 'NONE',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete('Users', null, {});
  }
};