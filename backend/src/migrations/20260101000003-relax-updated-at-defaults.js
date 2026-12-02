// backend/src/migrations/20260101000003-relax-updated-at-defaults.js
'use strict';

module.exports = {
    up: async (queryInterface) => {
        // Give updated_at a default so INSERTs that omit it still succeed
        await queryInterface.sequelize.query(`
            ALTER TABLE search_queries 
            ALTER COLUMN updated_at SET DEFAULT NOW(),
            ALTER COLUMN created_at SET DEFAULT NOW();
        `);
        console.log('✅ search_queries timestamps now default to NOW()');
    },
    down: async (queryInterface) => {
        await queryInterface.sequelize.query(`
            ALTER TABLE search_queries 
            ALTER COLUMN updated_at DROP DEFAULT,
            ALTER COLUMN created_at DROP DEFAULT;
        `);
    },
};
