// backend/src/migrations/20260101000001-enable-pg-trgm.js
'use strict';

module.exports = {
    up: async (queryInterface) => {
        await queryInterface.sequelize.query('CREATE EXTENSION IF NOT EXISTS pg_trgm;');
        console.log('✅ pg_trgm extension enabled');
    },
    down: async (queryInterface) => {
        await queryInterface.sequelize.query('DROP EXTENSION IF EXISTS pg_trgm;');
    },
};
