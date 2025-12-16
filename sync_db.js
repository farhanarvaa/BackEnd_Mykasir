require('dotenv').config();
const sequelize = require('./config/database');
const { User, Product, Customer, Transaction } = require('./models');

async function syncDatabase() {
    try {
        console.log('Testing database connection...');
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');

        console.log('Syncing models...');
        await sequelize.sync({ alter: true }); // alter: true will update tables if they exist
        console.log('All models were synchronized successfully.');

        console.log('Database setup complete! You can now start the server.');
        process.exit(0);
    } catch (error) {
        console.error('Unable to connect to the database:', error);
        process.exit(1);
    }
}

syncDatabase();
