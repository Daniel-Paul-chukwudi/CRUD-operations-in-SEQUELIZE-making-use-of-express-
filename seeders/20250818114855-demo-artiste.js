'use strict';
const crypto = require('crypto')

module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('Artistes', [
      {
        id:crypto.randomUUID(),
        name: 'John Doe',
        gender:'Male',
        genre:'pop',
        country:'unknown',
        is_Married:true,
        record_label:"DBA music ",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },
  down: (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('Users', null, {});
  },
};
