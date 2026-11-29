// backend/src/migrations/20240101000015-create-external-sources.js
'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('external_sources', {
            id: {
                type: Sequelize.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            name: {
                type: Sequelize.STRING(100),
                allowNull: false,
                unique: true,
            },
            slug: {
                type: Sequelize.STRING(100),
                allowNull: false,
                unique: true,
            },
            description: {
                type: Sequelize.TEXT,
                allowNull: true,
            },
            website: {
                type: Sequelize.STRING(255),
                allowNull: true,
            },
            logo: {
                type: Sequelize.STRING(255),
                allowNull: true,
            },
            base_url: {
                type: Sequelize.STRING(500),
                allowNull: true,
            },
            scraping_enabled: {
                type: Sequelize.BOOLEAN,
                defaultValue: true,
            },
            last_scraped: {
                type: Sequelize.DATE,
                allowNull: true,
            },
            scrape_frequency_hours: {
                type: Sequelize.INTEGER,
                defaultValue: 24,
            },
            address: {
                type: Sequelize.TEXT,
                allowNull: true,
            },
            latitude: {
                type: Sequelize.DECIMAL(10, 8),
                allowNull: true,
            },
            longitude: {
                type: Sequelize.DECIMAL(11, 8),
                allowNull: true,
            },
            phone: {
                type: Sequelize.STRING(20),
                allowNull: true,
            },
            email: {
                type: Sequelize.STRING(255),
                allowNull: true,
            },
            is_active: {
                type: Sequelize.BOOLEAN,
                defaultValue: true,
            },
            metadata: {
                type: Sequelize.JSONB,
                defaultValue: {},
            },
            created_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.NOW,
            },
            updated_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.NOW,
            },
        });

        // Indexes for performance
        await queryInterface.addIndex('external_sources', ['name']);
        await queryInterface.addIndex('external_sources', ['slug']);
        await queryInterface.addIndex('external_sources', ['scraping_enabled']);
        await queryInterface.addIndex('external_sources', ['is_active']);

        console.log('✅ external_sources table created');
    },

    down: async (queryInterface) => {
        await queryInterface.dropTable('external_sources');
    },
};
