// backend/src/migrations/20240101000016-create-product-views.js
'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('product_views', {
            id: {
                type: Sequelize.BIGINT,
                autoIncrement: true,
                primaryKey: true,
            },
            product_id: {
                type: Sequelize.UUID,
                allowNull: false,
                references: {
                    model: 'products',
                    key: 'id',
                },
                onDelete: 'CASCADE',
            },
            user_id: {
                type: Sequelize.UUID,
                allowNull: true,
                references: {
                    model: 'users',
                    key: 'id',
                },
                onDelete: 'SET NULL',
            },
            ip_hash: {
                type: Sequelize.STRING(64),
                allowNull: true,
            },
            session_id: {
                type: Sequelize.STRING(255),
                allowNull: true,
            },
            referrer: {
                type: Sequelize.STRING(500),
                allowNull: true,
            },
            user_agent: {
                type: Sequelize.TEXT,
                allowNull: true,
            },
            viewed_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.NOW,
            },
            duration_ms: {
                type: Sequelize.INTEGER,
                allowNull: true,
            },
            created_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.NOW,
            },
        });

        await queryInterface.addIndex('product_views', ['product_id']);
        await queryInterface.addIndex('product_views', ['user_id']);
        await queryInterface.addIndex('product_views', ['viewed_at']);
        await queryInterface.addIndex('product_views', ['product_id', 'viewed_at']);

        console.log('✅ product_views table created');
    },

    down: async (queryInterface) => {
        await queryInterface.dropTable('product_views');
    },
};
