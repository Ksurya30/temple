const mysql = require('mysql2/promise');
require('dotenv').config();

const config = {
    host: process.env.DB_HOST || 'mysql-container',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root123',
    database: process.env.DB_NAME || 'templedb',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

let pool;

async function getPool() {
    if (!pool) {
        try {
            pool = mysql.createPool(config);
            console.log('Database Pool Created');
        } catch (err) {
            console.error('Failed to create DB pool:', err.message);
            throw err;
        }
    }
    return pool;
}

const query = async (sql, params) => {
    const dbPool = await getPool();
    return dbPool.execute(sql, params);
};

module.exports = {
    query,
    getPool
};
